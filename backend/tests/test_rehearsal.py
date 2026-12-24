"""The prepare → rehearse → review → debrief loop, always against in-memory providers."""

import json

import httpx
import pytest

from app import main, providers, roleplay


@pytest.fixture
def live(monkeypatch):
    """Exercise the real request code paths; the transport stays in memory."""
    seen = []
    replies = []

    def handler(request):
        seen.append(json.loads(request.content))
        return httpx.Response(
            200,
            json={
                "id": "x",
                "object": "chat.completion",
                "created": 0,
                "model": "x",
                "choices": [
                    {
                        "index": 0,
                        "finish_reason": "stop",
                        "message": {"role": "assistant", "content": json.dumps(replies.pop(0))},
                    }
                ],
            },
        )

    from contextlib import asynccontextmanager

    @asynccontextmanager
    async def http(_app):
        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
            yield client

    monkeypatch.setattr(providers, "provider_http", http)
    monkeypatch.setattr(providers, "mock_enabled", lambda: False)
    monkeypatch.setenv("PARLONS_OPENAI_API_KEY", "fake-test-value")
    return seen, replies


def test_every_twist_belongs_to_a_known_scene():
    assert set(roleplay.TWISTS) <= set(main.TOPICS)
    assert roleplay.TU_SCENES <= set(main.TOPICS)


@pytest.mark.parametrize("twist", [True, False])
def test_twist_arrives_once_on_the_third_turn(api, transport, twist):
    seen = []

    def handler(request):
        seen.append(json.loads(request.content)["messages"][0]["content"])
        return providers.mock_response(request)

    transport(handler)
    session = api.post("/sessions", json={"topic": "caf", "options": {"twist": twist}}).json()["id"]
    for index in range(5):
        api.post("/chat", json={"session_id": session, "message": f"Bonjour {index}"})
    assert ["IMPRÉVU" in prompt for prompt in seen] == [False, False, twist, False, False]
    if twist:
        assert roleplay.twist_for("caf", session) in seen[2]


def test_level_change_applies_to_the_running_conversation(api, session, transport):
    seen = []

    def handler(request):
        seen.append(json.loads(request.content)["messages"][0]["content"])
        return providers.mock_response(request)

    transport(handler)
    api.post("/chat", json={"session_id": session, "message": "Un"})
    api.post("/chat", json={"session_id": session, "message": "Deux", "level": "A1-A2"})
    api.post("/chat", json={"session_id": session, "message": "Trois"})
    assert '"level":"B1-B2"' in seen[0]
    assert '"level":"A1-A2"' in seen[1] and '"level":"A1-A2"' in seen[2]
    assert api.get(f"/sessions/{session}").json()["options"]["level"] == "A1-A2"


def test_own_situation_uses_prepared_opening_and_partner(api, transport):
    seen = []

    def handler(request):
        seen.append(json.loads(request.content)["messages"][0]["content"])
        return providers.mock_response(request)

    transport(handler)
    options = {
        "situation": "Demander un délai",
        "partner": "votre professeure",
        "opening": "Entrez, je vous écoute.",
    }
    created = api.post("/sessions", json={"topic": "daily", "options": options}).json()
    assert created["messages"][0]["content"] == "Entrez, je vous écoute."
    api.post("/chat", json={"session_id": created["id"], "message": "Bonjour"})
    assert "votre professeure" in seen[0] and "Camille" not in seen[0]


def test_rescue_does_not_touch_the_conversation(api, session):
    result = api.post("/help", json={"session_id": session, "wanted": "我想预约"})
    assert result.status_code == 200 and result.json()["suggestions"]
    assert len(api.get(f"/sessions/{session}").json()["messages"]) == 1
    assert api.post("/help", json={"session_id": "missing"}).status_code == 404


def test_rescue_sends_wish_and_context_as_data(api, live):
    seen, replies = live
    session = api.post("/sessions", json={"topic": "bakery"}).json()["id"]
    replies += [{"suggestions": [{"fr": "Une baguette.", "meaning": "一根法棍"}]}]
    result = api.post("/help", json={"session_id": session, "wanted": "一根法棍", "level": "A1-A2"})
    assert result.json()["suggestions"][0]["fr"] == "Une baguette."
    system, user = (message["content"] for message in seen[0]["messages"])
    assert "A1-A2" in system and "一根法棍" not in system
    assert json.loads(user)["wanted"] == "一根法棍"
    replies += [{"suggestions": []}]
    assert api.post("/help", json={"session_id": session}).status_code == 502


def test_prepare_and_debrief_contracts(api, live):
    _, replies = live
    sheet = {
        "partner": "un agent",
        "partner_label": "工作人员",
        "opening": "Bonjour, je vous écoute.",
        "goals": ["a", "b", "c"],
        "phrases": [{"fr": "Bonjour", "meaning": "你好"}] * 5,
        "questions": [{"fr": "Oui ?", "meaning": "是吗"}] * 3,
    }
    replies += [sheet, {**sheet, "goals": ["a"]}]
    assert api.post("/prepare", json={"situation": "问房补"}).json() == sheet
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


@pytest.mark.parametrize(
    "path,body", [("/prepare", {"situation": "x"}), ("/debrief", {"notes": "x"})]
)
def test_missing_text_key_is_reported(api, live, monkeypatch, path, body):
    monkeypatch.setattr(providers, "configured_openai_key", lambda: "")
    assert api.post(path, json=body).status_code == 503


def test_review_is_saved_and_reused_until_the_conversation_grows(api, session, monkeypatch):
    calls = []

    async def review(_app, turns, language):
        calls.append(language)
        return providers.SessionReview(summary=f"v{len(calls)}", strengths=[], corrections=[])

    monkeypatch.setattr(providers, "review_session", review)
    path = f"/sessions/{session}/review"
    assert api.get(path).status_code == 404
    api.post("/chat", json={"session_id": session, "message": "Bonjour"})
    assert api.post(path, json={}).json()["summary"] == "v1"
    assert api.post(path, json={}).json()["summary"] == "v1"
    assert api.get(path).json()["summary"] == "v1"
    api.post("/chat", json={"session_id": session, "message": "Encore"})
    assert api.post(path, json={}).json()["summary"] == "v2"
    assert len(calls) == 2


def test_history_lists_only_real_conversations_and_can_delete(api, session):
    assert api.get("/sessions").json()["sessions"] == []
    api.post("/chat", json={"session_id": session, "message": "Bonjour"})
    api.post(f"/sessions/{session}/review", json={})
    item = api.get("/sessions").json()["sessions"][0]
    assert (item["id"], item["turns"], item["reviewed"]) == (session, 1, True)
    assert api.post(f"/sessions/{session}/delete").status_code == 200
    assert api.get(f"/sessions/{session}").status_code == 404
    with main.connect() as db:
        for table in ("messages", "reviews", "transcripts"):
            assert not db.execute(f"SELECT 1 FROM {table}").fetchone()


def test_only_reusable_phrases_are_cached(api, transport):
    seen = []

    def handler(request):
        seen.append(1)
        return providers.mock_response(request)

    transport(handler)
    for _ in range(3):
        body = {"text": "Une baguette, s’il vous plaît.", "reusable": True}
        assert api.post("/speech/synthesize", json=body).status_code == 200
    assert len(seen) == 1
    for _ in range(2):
        api.post("/speech/synthesize", json={"text": "Réponse personnelle"})
    assert len(seen) == 3
    with main.connect() as db:
        assert db.execute("SELECT COUNT(*) FROM speech_cache").fetchone()[0] == 1


def test_notebook_rejects_stale_and_oversized_saves(api):
    assert api.get("/notebook").json() == {"version": 0, "data": None}
    assert api.post("/notebook", json={"version": 0, "data": {"a": 1}}).json() == {"version": 1}
    assert api.post("/notebook", json={"version": 0, "data": {}}).status_code == 409
    assert api.get("/notebook").json() == {"version": 1, "data": {"a": 1}}
    big = {"version": 1, "data": {"a": "x" * main.NOTEBOOK_MAX_BYTES}}
    assert api.post("/notebook", json=big).status_code == 413


def test_debrief_rehearsal_keeps_the_original_scene(api, transport):
    seen = []

    def handler(request):
        seen.append(json.loads(request.content)["messages"][0]["content"])
        return providers.mock_response(request)

    transport(handler)
    options = {"situation": "On vous demande un document.", "review_targets": ["Lequel ?"]}
    created = api.post("/sessions", json={"topic": "caf", "options": options}).json()
    assert created["messages"][0]["content"] == main.OPENERS["caf"]
    api.post("/chat", json={"session_id": created["id"], "message": "Bonjour"})
    assert main.TOPICS["caf"] in seen[0] and "On vous demande un document." in seen[0]
