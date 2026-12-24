"""Extra guidance for rehearsing a real errand; free chat and challenges keep their own."""

TU_SCENES = {"self_intro", "friends", "invite", "decline", "lunch"}


def role_guidance(topic: str, counterpart: str | None = None) -> str:
    """The other person of the scene, never a teacher or an assistant."""
    if topic == "daily" and not counterpart:
        return ""
    return (
        " RÉPÉTITION AVANT UNE VRAIE CONVERSATION EN FRANCE. "
        + (
            "Joue l’interlocuteur décrit par counterpart et situation dans les paramètres "
            "ci-dessous. "
            if counterpart
            else ""
        )
        + (
            "Tutoie l’apprenant. "
            if topic in TU_SCENES and not counterpart
            else "Vouvoie l’apprenant, sauf si la situation est clairement amicale. "
        )
        + "S’il dit qu’il n’a pas compris ou te demande de répéter, reformule plus simplement "
        "sans changer de sujet. Utilise des noms, références et montants fictifs. N’affirme pas "
        "de règle administrative, juridique ou médicale comme un fait réel ; reste général. "
    )
