import json

from app import providers


def events(response):
    return [json.loads(line) for line in response.text.splitlines() if line]


def test_reply_prefix_handles_partial_and_escaped_french():
    assert providers.reply_prefix('{"reply":"Bon') == ("Bon", False)
    assert providers.reply_prefix(r'{"reply":"Bonjour, \u00e7a va ?","correction":"x"}') == (
        "Bonjour, ça va ?", True
    )
    assert providers.reply_prefix(r'{"reply":"Elle dit \"oui\"","correction":"x"}') == (
        'Elle dit "oui"', True
    )
    assert providers.reply_prefix('{"correction":"Not the reply","reply":"Bonjour"}') == ("", False)


def test_mock_stream_saves_turn_and_emits_reply_before_feedback(api, session):
    response = api.post("/chat?stream=true", json={"session_id": session, "message": "Bonjour"})
    assert response.status_code == 200
    assert response.headers["content-type"].startswith("application/x-ndjson")
    received = events(response)
    assert [event["type"] for event in received] == ["delta", "reply", "done"]
    result = received[-1]["value"]
    assert result["reply"] == received[1]["value"]
    assert result["session"] == api.get(f"/sessions/{session}").json()
    assert len(result["session"]["messages"]) == 3


def test_stream_preserves_spoken_reply_when_feedback_cannot_be_validated(api, session, monkeypatch):
    async def invalid_feedback(_app, _messages, emit):
        await emit("delta", "Bonjour !")
        await emit("reply", "Bonjour !")
        return providers.TutorReply(reply="Bonjour !", correction=""), True

    async def still_broken(_app, _messages):
        raise ValueError("invalid")

    monkeypatch.setattr(providers, "tutor_reply_stream", invalid_feedback)
    monkeypatch.setattr(providers, "tutor_reply", still_broken)
    response = api.post("/chat?stream=true", json={"session_id": session, "message": "Bonjour"})
    result = events(response)[-1]["value"]
    assert result["reply"] == "Bonjour !"
    assert result["feedback_pending_failed"] is True
    assert result["correction"] == ""
    assert result["session"]["messages"][-1]["content"] == "Bonjour !"


def test_realtime_token_and_transcript_session_ownership(api, session, monkeypatch):
    assert api.post("/speech/realtime-token", json={"session_id": "missing"}).status_code == 404
    assert api.post("/speech/realtime-token", json={"session_id": session}).status_code == 503
    monkeypatch.setenv("MOCK_AI", "false")
    monkeypatch.setenv("ELEVENLABS_API_KEY", "not-a-real-key")

    async def fake_token(_app):
        return "temporary-single-use-token"

    monkeypatch.setattr(providers, "realtime_scribe_token", fake_token)
    response = api.post("/speech/realtime-token", json={"session_id": session})
    assert response.status_code == 200
    assert response.json() == {"token": "temporary-single-use-token"}
    assert response.headers["cache-control"] == "no-store"
    monkeypatch.setenv("MOCK_AI", "true")
    payload = {"session_id": session, "text": "Je voudrais une café."}
    saved = api.post("/speech/realtime-transcript", json=payload)
    assert saved.status_code == 200
    assert saved.json()["original_text"] == payload["text"]
    missing = api.post("/speech/realtime-transcript", json={**payload, "session_id": "missing"})
    assert missing.status_code == 404
    result = api.post("/chat", json={
        "session_id": session, "message": "Je voudrais un café.",
        "transcript_id": saved.json()["id"],
    }).json()
    learner = result["session"]["messages"][-2]
    assert learner["original_transcript"] == payload["text"]
    assert learner["content"] == "Je voudrais un café."
