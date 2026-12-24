"""Prepare, rehearse and debrief a real errand, always against in-memory providers."""

import json

import httpx
import pytest

from app import cloud_auth, main, providers, roleplay, security

SHEET = {
    "partner": "un agent",
    "partner_label": "工作人员",
    "opening": "Bonjour, je vous écoute.",
    "goals": ["a", "b", "c"],
    "phrases": [{"fr": "Bonjour", "meaning": "你好"}] * 5,
    "questions": [{"fr": "Oui ?", "meaning": "是吗"}] * 3,
}


@pytest.fixture
def prompts(transport):
    seen = []

    def handler(request):
        messages = json.loads(request.content)["messages"]
        seen.append("\n".join(m["content"] for m in messages if m["role"] == "system"))
        return providers.mock_response(request)

    transport(handler)
    return seen


@pytest.fixture
def live(monkeypatch):
    """Exercise the real request code paths; the transport stays in memory."""
    from contextlib import asynccontextmanager

    seen, replies = [], []

    def handler(request):
        seen.append(json.loads(request.content))
        message = {"role": "assistant", "content": json.dumps(replies.pop(0))}
        return httpx.Response(
            200,
            json={
                "id": "x", "object": "chat.completion", "created": 0, "model": "x",
                "choices": [{"index": 0, "finish_reason": "stop", "message": message}],
            },
        )

    @asynccontextmanager
    async def http(_app):
        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
            yield client

    monkeypatch.setattr(providers, "provider_http", http)
    monkeypatch.setattr(providers, "mock_enabled", lambda: False)
    monkeypatch.setenv("PARLONS_OPENAI_API_KEY", "fake-test-value")
    return seen, replies


def test_role_guidance_only_applies_to_real_errands():
    assert roleplay.role_guidance("daily") == ""
    assert "Vouvoie" in roleplay.role_guidance("caf")
    assert "Tutoie" in roleplay.role_guidance("lunch")
    assert "counterpart" in roleplay.role_guidance("daily", "votre professeure")
    assert roleplay.TU_SCENES <= set(main.TOPICS)


def test_level_change_applies_to_the_running_conversation(api, session, prompts):
    for text, extra in [("Un", {}), ("Deux", {"level": "A1-A2"}), ("Trois", {})]:
        body = {"session_id": session, "message": text, **extra}
        assert api.post("/chat", json=body).status_code == 200
    assert '"level":"B1-B2"' in prompts[0]
    assert '"level":"A1-A2"' in prompts[1] and '"level":"A1-A2"' in prompts[2]
    assert api.get(f"/sessions/{session}").json()["options"]["level"] == "A1-A2"


def test_own_situation_uses_prepared_opening_and_counterpart(api, prompts):
    options = {
        "situation": "Demander un délai",
        "counterpart": "votre professeure",
        "opening": "Entrez, je vous écoute.",
    }
    created = api.post("/sessions", json={"topic": "daily", "options": options}).json()
    assert created["messages"][0]["content"] == "Entrez, je vous écoute."
    api.post("/chat", json={"session_id": created["id"], "message": "Bonjour"})
    assert "votre professeure" in prompts[0] and "RÉPÉTITION AVANT" in prompts[0]


def test_debrief_practice_opens_in_character(api):
    options = {"situation": "Il manque un document.", "review_targets": ["Quel document ?"]}
    opened = api.post(
        "/sessions", json={"topic": "caf", "options": {**options, "opening": "Bonjour, la CAF."}}
    ).json()
    assert opened["messages"][0]["content"] == "Bonjour, la CAF."


def test_prepare_and_debrief_contracts(api, live):
    seen, replies = live
    replies += [SHEET, {**SHEET, "goals": ["a"]}]
    assert api.post("/prepare", json={"situation": "问房补"}).json() == SHEET
    system, user = (message["content"] for message in seen[0]["messages"])
    assert "问房补" not in system and json.loads(user)["situation"] == "问房补"
    assert api.post("/prepare", json={"situation": "问房补"}).status_code == 502
    assert api.post("/prepare", json={"situation": "  "}).status_code == 422
    answer = {
        "explanation": "可能是",
        "phrases": [{"fr": "Pardon ?", "meaning": "请再说一遍"}],
        "next_situation": "On vous demande un document.",
    }
    replies += [answer]
    assert api.post("/debrief", json={"topic": "caf", "notes": "attestation?"}).json() == answer
    assert api.post("/debrief", json={"topic": "nope", "notes": "x"}).status_code == 422


def test_new_paid_routes_are_limited_and_require_sign_in(api, monkeypatch):
    assert {"/prepare", "/debrief", "/cards"} <= security.BILLABLE_PATHS
    body = {"situation": "问房补"}
    monkeypatch.setenv("PARLONS_PUBLIC_SITE", "true")
    monkeypatch.setenv("SITE_PASSWORD", "a-long-test-password")
    monkeypatch.setenv("SESSION_SECRET", "x" * 40)
    monkeypatch.setenv("MAX_CALLS_PER_MINUTE", "1")
    assert api.post("/api/backend/prepare", json=body).status_code == 401
    cookie = {"cookie": f"{security.COOKIE}={security.make_session()}"}
    assert api.post("/api/backend/prepare", json=body, headers=cookie).status_code == 200
    assert api.post("/api/backend/prepare", json=body, headers=cookie).status_code == 429


def test_cloud_mode_rejects_anonymous_preparation(api, monkeypatch):
    monkeypatch.setattr(cloud_auth, "enabled", lambda: True)
    for path in ("/prepare", "/debrief", "/cards"):
        assert api.post(path, json={}).status_code == 401


def test_every_scene_is_complete_and_registers_drive_tu():
    for scene in main.CATALOG:
        assert scene["register"] in {"tu", "vous"}
        assert scene["role"] and scene["opening"] and scene["zh"] and scene["en"]
    assert {"apero", "strike_talk", "lunch"} <= roleplay.TU_SCENES
    assert not {"daily", "challenge_react", "caf"} & roleplay.TU_SCENES


def test_new_challenges_open_with_their_prompt_and_state_the_goal():
    from app.challenges import BY_TOPIC, challenge_opening, challenge_prompt
    from app.learning import PracticeOptions

    for kind in ("explain", "react", "persuade"):
        topic = f"challenge_{kind}"
        for seed, item in enumerate(BY_TOPIC[topic][1]["seeds"]):
            options = PracticeOptions(challenge={"seed": seed})
            assert item["fr"] in challenge_opening(topic, options)
            assert item["en"] in challenge_prompt(topic, options)


@pytest.mark.parametrize("level", ["A1-A2", "B1-B2", "C1"])
def test_tutor_gets_exactly_one_level_and_nothing_that_contradicts_it(api, prompts, level):
    session = api.post("/sessions", json={"topic": "caf", "options": {"level": level}}).json()
    api.post("/chat", json={"session_id": session["id"], "message": "Bonjour."})
    assert prompts[-1].count("NIVEAU A1-A2") == (level == "A1-A2")
    assert prompts[-1].count("NIVEAU B1-B2") == (level == "B1-B2")
    assert prompts[-1].count("NIVEAU C1") == (level == "C1")
    for leftover in ("phrases courtes et accessibles", "niveau observé", "1 à 3 phrases"):
        assert leftover not in prompts[-1]


@pytest.mark.parametrize(("level", "shown", "upgrades"), [("A1-A2", 3, None), ("C1", 5, 1)])
def test_review_depth_follows_the_level(api, transport, level, shown, upgrades):
    fix = [
        {"original": word, "suggestion": word + "x", "explanation": "解释"}
        for word in ("jamais écrit", "un", "deux", "trois", "quatre", "cinq")
    ]
    polish = [
        {"original": "Je veux ce café", "suggestion": "Je prends ce café", "explanation": "自然"},
        {"original": "jamais dit", "suggestion": "inventé", "explanation": "编造"},
        {"original": "un", "suggestion": "une", "explanation": "重复"},
    ]
    seen = []

    def handler(request):
        body = json.loads(request.content)
        if "SESSION_REVIEW" not in body["messages"][0]["content"]:
            return providers.mock_response(request)
        seen.append(body["messages"][0]["content"])
        answer = {"summary": "总结", "strengths": [], "corrections": fix, "upgrades": polish}
        return httpx.Response(200, json={
            "id": "x", "object": "chat.completion", "created": 0, "model": "mock",
            "choices": [{"index": 0, "finish_reason": "stop", "message": {
                "role": "assistant", "content": json.dumps(answer)}}],
        })

    transport(handler)
    created = api.post("/sessions", json={"topic": "cafe", "options": {"level": level}})
    session = created.json()["id"]
    text = "Je veux ce café et un deux trois quatre cinq."
    api.post("/chat", json={"session_id": session, "message": text})
    review = api.post(f"/sessions/{session}/review", json={"language": "zh"}).json()
    assert f"NIVEAU {level}" in seen[0]
    assert len(review["corrections"]) == shown
    assert (len(review["upgrades"]) if upgrades else review.get("upgrades")) == upgrades


def test_cards_are_short_grounded_and_never_teach_the_mistake(api, live):
    long = "Oui, j'ai fait mon dossier il y a deux mois mais je n'ai pas reçu l'argent."
    items = [
        {"sentence": long, "focus": "l'argent", "wrong": "le argent", "explanation": "省音"},
        {"sentence": long, "focus": "l'argent", "wrong": "le argent"},
        {"sentence": "rendez-vous"},
        {"sentence": "Bonjour"},
    ]
    good = {"sentence": "Je n'ai pas reçu l'argent.", "focus": "l'argent", "meaning": "我没收到钱"}
    seen, replies = live
    replies.append({"cards": [
        good,
        {**good, "sentence": "Je n'ai pas reçu le argent.", "focus": "le argent"},
        {"sentence": "Je veux prendre rendez-vous.", "focus": "un café", "meaning": "预约"},
        {"sentence": "Bonjour madame."},
    ]})
    result = api.post("/cards", json={"items": items})
    assert result.status_code == 200
    assert result.json()["cards"] == [{**good, "explanation": ""}, None, None, None]
    assert "MAKE_CARDS" in seen[0]["messages"][0]["content"]


def test_cards_reject_a_mismatched_answer_and_oversized_requests(api, live):
    live[1].append({"cards": []})
    assert api.post("/cards", json={"items": [{"sentence": "Bonjour"}]}).status_code == 502
    assert api.post("/cards", json={"items": [{"sentence": "a"}] * 11}).status_code == 422
