"""Ground per-turn corrections in the current utterance, never an earlier turn."""

import re
from difflib import SequenceMatcher

from . import providers
from .providers import MISTAKE_CATEGORY_GUIDANCE, TutorReply

FEEDBACK_CONTRACT = (
    " FEEDBACK_CURRENT_TURN: corrige UNIQUEMENT le tout dernier message utilisateur, "
    "jamais un message précédent ni une réplique de l’IA. corrected_text doit être la "
    "version corrigée de TOUT ce message, en conservant les phrases déjà correctes. "
    "Explique CHAQUE erreur que tu modifies, pas seulement la première. Retourne "
    "correction_details:[{original,suggestion,explanation,category}], une entrée par erreur ; "
    "original cite exactement le fragment du dernier message, suggestion figure exactement "
    "dans corrected_text ; explanation est dans la langue d’interface. N’invente pas "
    "d’erreur ni de correction stylistique nécessaire. correction_source recopie exactement "
    "le dernier message s’il y a une correction, sinon chaîne vide. correction reste "
    "un résumé compatible ; sans erreur, correction_details=[], correction_source='', "
    "correction='', corrected_text='', review_prompt=''. Réponse JSON uniquement."
) + MISTAKE_CATEGORY_GUIDANCE


WORD = r"[\w’'-]+"


def words(text):
    return re.findall(WORD, text.casefold())


def validate_feedback(reply: TutorReply, current: str, previous: list[dict]):
    has_feedback = bool(reply.correction or reply.corrected_text or reply.correction_details)
    if not has_feedback:
        return
    if reply.correction_source and reply.correction_source != current:
        raise ValueError("Correction source is not the current utterance")
    # Legacy provider responses did not include source/details. Catch the screenshot regression
    # even for those, without migrating or trusting previously saved feedback.
    for index, item in enumerate(previous):
        if (
            not reply.correction_source
            and item.get("corrected_text") == reply.corrected_text
            and reply.corrected_text
        ):
            source = previous[index - 1] if index else {}
            if source.get("role") == "user" and source.get("content") != current:
                if words(current) != words(reply.corrected_text):
                    raise ValueError("Correction was copied from an earlier turn")
    if reply.correction_details and reply.correction_source != current:
        raise ValueError("Correction details require the exact current source")
    if (
        reply.correction_source != current
        or not reply.correction_details
        or not reply.corrected_text
    ):
        raise ValueError(
            "Every correction requires current source, corrected text and error details"
        )
    for detail in reply.correction_details:
        if detail.original not in current or detail.suggestion not in reply.corrected_text:
            raise ValueError("Correction detail is not grounded in this utterance")
        if not detail.explanation.strip() or detail.original == detail.suggestion:
            raise ValueError("Empty or unchanged correction detail")
    if reply.correction_details:
        a, b = words(current), words(reply.corrected_text)
        covered = set()
        suggestions = set()
        for detail in reply.correction_details:
            covered.update(words(detail.original))
            suggestions.update(words(detail.suggestion))
        for tag, start, end, b_start, b_end in SequenceMatcher(
            None, a, b, autojunk=False
        ).get_opcodes():
            if tag != "equal" and any(word not in covered for word in a[start:end]):
                raise ValueError("A changed fragment has no error explanation")
            if tag != "equal" and any(word not in suggestions for word in b[b_start:b_end]):
                raise ValueError("An inserted fragment has no error explanation")


def changed_fragments(current: str, corrected: str) -> list[tuple[str, str]]:
    """Every edit as exact quotes of both sentences; insertions borrow a neighbouring word."""
    a, b = (list(re.finditer(WORD, text)) for text in (current, corrected))
    matcher = SequenceMatcher(
        None, [w[0].casefold() for w in a], [w[0].casefold() for w in b], autojunk=False
    )
    found = []
    for tag, start, end, b_start, b_end in matcher.get_opcodes():
        if tag == "equal":
            continue
        if start == end or b_start == b_end:
            # Equal words surround an insertion or deletion, so both sides gain the same one.
            if end < len(a) and b_end < len(b):
                end, b_end = end + 1, b_end + 1
            elif start and b_start:
                start, b_start = start - 1, b_start - 1
            else:
                continue
        found.append((
            current[a[start].start():a[end - 1].end()],
            corrected[b[b_start].start():b[b_end - 1].end()],
        ))
    return found


def salvage_feedback(reply: TutorReply, current: str, previous: list[dict]) -> TutorReply | None:
    """Keep what is usable of imperfect feedback; None when it is not about this message."""
    details = [
        item for item in reply.correction_details
        if item.original in current
        and item.original != item.suggestion
        and item.explanation.strip()
    ]
    corrected = reply.corrected_text.strip()
    if not corrected:
        corrected = current
        for item in details:
            corrected = corrected.replace(item.original, item.suggestion, 1)
        if corrected == current:
            return None if reply.correction.strip() else without_feedback(reply)
    if reply.correction_source != current and any(
        item.get("corrected_text") == corrected for item in previous
    ):
        return None
    if SequenceMatcher(None, current.casefold(), corrected.casefold()).ratio() < 0.5:
        return None
    details = [item for item in details if item.suggestion in corrected]
    if words(current) == words(corrected) and not details:
        return without_feedback(reply)
    return reply.model_copy(update={
        "corrected_text": corrected, "correction_source": current, "correction_details": details,
    })


def without_feedback(reply: TutorReply) -> TutorReply:
    return reply.model_copy(update={
        "correction": "", "corrected_text": "", "review_prompt": "",
        "correction_source": "", "correction_details": [],
    })


def unexplained(reply: TutorReply, current: str) -> list[tuple[str, str]]:
    if not reply.corrected_text:
        return []
    covered = {w for item in reply.correction_details for w in words(item.original)}
    suggested = {w for item in reply.correction_details for w in words(item.suggestion)}
    return [
        (before, after) for before, after in changed_fragments(current, reply.corrected_text)
        if not (set(words(before)) <= covered and set(words(after)) <= suggested)
    ]


async def complete_feedback(app, reply, current, previous, language) -> TutorReply | None:
    """Finish the AI's correction instead of discarding it when its error list has gaps."""
    result = salvage_feedback(reply, current, previous)
    if result is None:
        return None
    missing = unexplained(result, current)
    if missing:
        try:
            explained = await providers.explain_changes(
                app, current, result.corrected_text, missing, language
            )
        except Exception as exc:
            providers.failure_detail("OpenAI", "explain_changes", exc)
            explained = []
        unavailable = (
            "This was corrected, but no explanation could be generated."
            if language == "English" else "这里已改正，但解释暂时没有生成。"
        )
        result = result.model_copy(update={"correction_details": [
            *result.correction_details,
            *(
                providers.CorrectionDetail(
                    original=before, suggestion=after,
                    explanation=explained[i].explanation if explained else unavailable,
                    category=explained[i].category if explained else None,
                )
                for i, (before, after) in enumerate(missing)
            ),
        ][:20]})
    try:
        validate_feedback(result, current, previous)
    except ValueError:
        return None
    return result


def numbered_feedback(reply: TutorReply) -> str:
    return (
        "\n".join(
            f"{index}. {item.original} → {item.suggestion} : {item.explanation}"
            for index, item in enumerate(reply.correction_details, 1)
        )
        or reply.correction
    )
