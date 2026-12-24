import json

import httpx
import pytest

from app import providers


def test_persona_opening_is_stored_once_and_sent_in_context(api, transport):
    session = api.post("/sessions", json={"topic": "cafe"}).json()
    for _ in range(3):
        history = api.get(f"/sessions/{session['id']}").json()["messages"]
        assert len(history) == 1
        assert "assistante de français" not in history[0]["content"]
        assert "sers" in history[0]["content"]
    seen = []

    def handler(request):
        seen.append(json.loads(request.content))
        return providers.mock_response(request)

    transport(handler)
    assert (
        api.post("/chat", json={"session_id": session["id"], "message": "Bonjour"}).status_code
        == 200
    )
    assert "sers" in seen[0]["messages"][1]["content"]
    assert "Camille" in seen[0]["messages"][0]["content"]


@pytest.mark.parametrize(
    "text",
    ["Le nom café est masculin. Il faut utiliser un café.", "On dit un café.", "请使用阳性冠词。"],
)
def test_obvious_wrong_language_is_detected(text):
    assert providers.feedback_needs_english(text)


@pytest.mark.parametrize(
    "text",
    [
        "Use un café: café is a masculine noun.",
        "Say 'Je voudrais un café, s’il vous plaît'.",
        "Use 'Je suis allé', not 'Je suis aller'.",
    ],
)
def test_english_with_french_examples_is_allowed(text):
    assert not providers.feedback_needs_english(text)


def test_english_feedback_repairs_french_without_translating_reply(api, session, transport):
    seen = []

    def handler(request):
        payload = json.loads(request.content)
        seen.append(payload)
        if "LOCALIZE_FEEDBACK" in payload["messages"][0]["content"]:
            return providers.mock_response(request)
        body = providers.mock_response(request).json()
        body["choices"][0]["message"]["content"] = json.dumps(
            {
                "reply": "Et avec ça ?",
                "correction": "Le nom café est masculin. Il faut utiliser un café.",
                "corrected_text": "Je voudrais un café.",
                "correction_source": "Je voudrais une café.",
                "correction_details": [
                    {
                        "original": "une",
                        "suggestion": "un",
                        "explanation": "Le nom café est masculin.",
                    }
                ],
                "review_prompt": "",
            }
        )
        return httpx.Response(200, json=body)

    transport(handler, handler)
    result = api.post(
        "/chat", json={"session_id": session, "message": "Je voudrais une café.", "language": "en"}
    )
    assert result.status_code == 200
    assert result.json()["reply"] == "Et avec ça ?"
    assert result.json()["corrected_text"] == "Je voudrais un café."
    assert result.json()["correction"] == "1. une → un : Use un café: café is a masculine noun."
    assert (
        result.json()["correction_details"][0]["explanation"]
        == "Use un café: café is a masculine noun."
    )
    assert result.json()["review_prompt"] == ""
    assert len(seen) == 3
    checks = [m for m in seen if "CORRECT_MESSAGE" in m["messages"][0]["content"]]
    assert "ALWAYS written in English" in checks[0]["messages"][0]["content"]
    stored = api.get(f"/sessions/{session}").json()["messages"][-1]
    assert stored["correction"] == result.json()["correction"]


def test_english_feedback_does_not_add_an_extra_request(api, session, transport):
    requests = []

    def handler(request):
        requests.append(request)
        return providers.mock_response(request)

    transport(handler)
    assert (
        api.post(
            "/chat", json={"session_id": session, "message": "Bonjour", "language": "en"}
        ).status_code
        == 200
    )
    assert len(requests) == 1


def test_failed_language_repair_is_bounded_and_does_not_store_french_feedback(
    api, session, transport
):
    requests = []

    def handler(request):
        payload = json.loads(request.content)
        requests.append(payload)
        body = providers.mock_response(request).json()
        feedback = {"correction": "Le nom café est masculin.", "review_prompt": ""}
        if "LOCALIZE_FEEDBACK" not in payload["messages"][0]["content"]:
            feedback.update(
                reply="Et avec ça ?",
                corrected_text="Un café.",
                correction_source="Une café",
                correction_details=[
                    {
                        "original": "Une",
                        "suggestion": "Un",
                        "explanation": "Le nom café est masculin.",
                    }
                ],
            )
        body["choices"][0]["message"]["content"] = json.dumps(feedback)
        return httpx.Response(200, json=body)

    transport(handler, handler)
    response = api.post(
        "/chat", json={"session_id": session, "message": "Une café", "language": "en"}
    )
    assert response.status_code == 502
    assert len(requests) == 3  # Scene, correction, one translation.
    assert len(api.get(f"/sessions/{session}").json()["messages"]) == 1


def test_conversation_mode_does_not_translate_hidden_feedback(api, session, transport):
    requests = []

    def handler(request):
        requests.append(request)
        body = providers.mock_response(request).json()
        body["choices"][0]["message"]["content"] = json.dumps(
            {
                "reply": "Et avec ça ?",
                "correction": "Le nom café est masculin.",
                "corrected_text": "Un café.",
                "review_prompt": "",
            }
        )
        return httpx.Response(200, json=body)

    transport(handler, handler)
    response = api.post(
        "/chat",
        json={
            "session_id": session,
            "message": "Une café",
            "language": "en",
            "practice_mode": "conversation",
        },
    )
    assert response.status_code == 200
    assert not response.json()["correction"]
    assert len(requests) == 1


def test_noe_switch_preserves_history_and_routes_to_selected_voice(api, transport):
    requests = []

    def handler(request):
        requests.append(request)
        return providers.mock_response(request)

    transport(handler)
    session = api.post("/sessions", json={"topic": "cafe", "options": {"partner": "noe"}}).json()
    assert session["messages"][0]["partner"] == "noe"
    for partner in ("noe", "camille"):
        response = api.post("/chat", json={
            "session_id": session["id"], "message": "Bonjour", "partner": partner,
        })
        assert response.status_code == 200
        prompt = json.loads(requests[-1].content)["messages"][0]["content"]
        assert ("Tu t’appelles Noé" in prompt) == (partner == "noe")
    history = api.get(f"/sessions/{session['id']}").json()["messages"]
    assert [m["partner"] for m in history if m["role"] == "assistant"] == ["noe", "noe", "camille"]
    assert api.post("/speech/synthesize", json={"voice": "noe", "text": "Bonjour"}).is_success
    assert requests[-1].url.path.endswith("/vCsptCe91UKbZe2sIB2T")


def test_partner_greetings_survive_reload_and_retries(api):
    import uuid

    session = api.post("/sessions", json={"topic": "cafe"}).json()
    path = f"/sessions/{session['id']}"
    for partner in ("noe", "camille", "noe"):
        switch = {"partner": partner, "switch_id": str(uuid.uuid4())}
        first = api.post(path + "/partner", json=switch)
        assert first.is_success
        assert api.post(path + "/partner", json=switch).json() == first.json()
        assert first.json()["partner"] == partner
    history = api.get(path).json()["messages"]
    assert [m["partner"] for m in history] == ["camille", "noe", "camille", "noe"]
