import json

import httpx

from app import main, providers
from app.scenario_events import EVENTS, scenario_event_prompt


def test_assist_does_not_append_to_conversation(api, session):
    before = api.get(f"/sessions/{session}").json()["messages"]
    hint = api.post("/assist", json={"session_id": session, "mode": "hint"})
    assert hint.status_code == 200
    assert hint.json()["expression"]
    native = api.post(
        "/assist", json={"session_id": session, "mode": "express", "text": "我想喝水"}
    )
    assert native.status_code == 200
    assert api.get(f"/sessions/{session}").json()["messages"] == before
    assert api.post(
        "/assist", json={"session_id": session, "mode": "express", "text": " "}
    ).status_code == 422
    assert api.post(
        "/assist", json={"session_id": "missing", "mode": "hint"}
    ).status_code == 404


def test_every_roleplay_has_stable_fictional_events():
    assert set(EVENTS) == {
        scene["id"] for scene in main.CATALOG if scene["category"] != "challenge"
    } - {"daily"}
    for topic, events in EVENTS.items():
        assert len(set(events)) == len(events) >= 2
        assert scenario_event_prompt(topic, "stable-session", 0) == ""
        prompts = [scenario_event_prompt(topic, "stable-session", n) for n in range(1, 7)]
        first = next(prompt for prompt in prompts if prompt)
        assert any(event in first and event in prompts[-1] for event in events)
        assert "introduis clairement" in first
        assert "Ne le réintroduis pas" in prompts[-1]
    assert scenario_event_prompt("daily", "stable-session", 6) == ""


def test_keywords_are_not_sent_as_chat(api, session):
    before = api.get(f"/sessions/{session}").json()["messages"]
    result = api.post("/assist", json={"session_id": session, "mode": "keywords"})
    assert result.status_code == 200
    assert "·" in result.json()["expression"]
    assert api.get(f"/sessions/{session}").json()["messages"] == before


def test_category_is_retained_and_unknown_category_is_not_fatal(api, session, transport):
    def handler(request):
        body = providers.mock_response(request).json()
        body["choices"][0]["message"]["content"] = json.dumps({
            "reply": "Très bien.",
            "correction": "Article",
            "corrected_text": "Je voudrais un café.",
            "correction_source": "Je voudrais une café.",
            "correction_details": [{
                "original": "une",
                "suggestion": "un",
                "explanation": "café est masculin.",
                "category": "article",
            }],
        })
        return httpx.Response(200, json=body)

    transport(handler, handler)
    result = api.post(
        "/chat", json={"session_id": session, "message": "Je voudrais une café."}
    )
    assert result.status_code == 200
    assert result.json()["correction_details"][0]["category"] == "article"
    assert providers.CorrectionDetail(
        original="a", suggestion="b", explanation="test", category="unknown"
    ).category is None


def test_surprise_state_requires_grounded_evidence_and_persists(api, transport):
    from app.scenario_events import scenario_event_prompt

    session = api.post("/sessions", json={
        "topic": "cafe", "options": {"scenario_variant": "surprise"}
    }).json()["id"]
    trigger = next(n for n in range(1, 6) if scenario_event_prompt("cafe", session, n))
    def respond(request):
        body = providers.mock_response(request).json()
        prompt = json.loads(request.content)["messages"][0]["content"]
        data = {"reply": "Très bien.", "correction": ""}
        if "ÉVÉNEMENT FICTIF" in prompt:
            data.update(reply="La boisson est indisponible.", event_state="introduced",
                        event_evidence="La boisson est indisponible.")
        elif "event_state=resolved" in prompt:
            data.update(event_state="resolved", event_evidence="Je prends un thé.")
        body["choices"][0]["message"]["content"] = json.dumps(data)
        return httpx.Response(200, json=body)
    transport(respond)
    for _ in range(trigger + 1):
        assert api.post("/chat", json={
            "session_id": session, "message": "Bonjour"
        }).status_code == 200
    assert api.get(f"/sessions/{session}").json()["event_status"] == "introduced"
    assert api.post("/chat", json={
        "session_id": session, "message": "Je prends un thé."
    }).status_code == 200
    assert api.get(f"/sessions/{session}").json()["event_status"] == "resolved"


def test_chat_can_enable_and_disable_surprise_without_restarting(api, session):
    for enabled in (True, False):
        response = api.post("/chat", json={
            "session_id": session, "message": "Bonjour", "surprise": enabled
        })
        assert response.status_code == 200
        history = api.get(f"/sessions/{session}").json()
        assert history["options"]["scenario_variant"] == ("surprise" if enabled else "standard")
