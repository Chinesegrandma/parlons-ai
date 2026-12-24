"""Mock regression coverage for current-turn feedback, all edits, and contextual lookup."""

import json

import httpx
import pytest

from app import providers


def response(request, data):
    body = providers.mock_response(request).json()
    body["choices"][0]["message"]["content"] = json.dumps(data)
    return httpx.Response(200, json=body)


SOURCE = "tu utilise quand il pluie"
CORRECTED = "tu utilises quand il pleut"
DETAILS = [
    {"original": "utilise", "suggestion": "utilises", "explanation": "主语 tu 搭配 utilises。"},
    {"original": "pluie", "suggestion": "pleut", "explanation": "下雨用动词 pleuvoir：il pleut。"},
]


def corrected():
    return {
        "reply": "C’est un parapluie ?",
        "correction": "两处用法错误。",
        "corrected_text": CORRECTED,
        "correction_source": SOURCE,
        "correction_details": DETAILS,
    }


def test_all_errors_are_numbered_persisted_and_bound_to_the_learner(api, session, transport):
    calls, checks = [], []

    def handler(request):
        calls.append(json.loads(request.content))
        return providers.mock_response(request)

    def corrections(request):
        checks.append(json.loads(request.content))
        return response(request, corrected())

    transport(handler, corrections)
    reply = api.post("/chat", json={"session_id": session, "message": SOURCE})
    assert reply.status_code == 200
    assert reply.json()["correction_details"] == DETAILS
    assert "1. utilise" in reply.json()["correction"]
    assert "\n2. pluie" in reply.json()["correction"]
    assert len(calls) == len(checks) == 1
    assert "corrected_text" not in json.dumps(calls)  # The partner only plays the scene.
    history = api.get(f"/sessions/{session}").json()["messages"]
    assert history[-1]["correction_details"] == DETAILS
    assert history[-1]["feedback_for"] == history[-2]["id"]
    assert json.loads(checks[0]["messages"][-1]["content"]) == {
        "partner_said": history[0]["content"], "message": SOURCE,
    }


def test_silence_is_not_a_verdict(api, session, transport):
    """Seen live: a message full of mistakes came back with empty feedback and looked correct."""
    message = "Je voudrais un groupe qui peut prendre mon visage plus petit."
    fixed = "Je voudrais une coupe qui peut rendre mon visage plus petit."
    details = [
        {"original": "un groupe", "suggestion": "une coupe", "explanation": "理发说 une coupe。"},
        {"original": "prendre", "suggestion": "rendre", "explanation": "使变得用 rendre。"},
    ]
    answers = [{"corrected_text": ""}, {"corrected_text": fixed, "correction_details": details}]
    transport(providers.mock_response, lambda request: response(request, answers.pop(0)))
    result = api.post("/chat", json={"session_id": session, "message": message}).json()
    assert result["corrected_text"] == fixed and result["correction_details"] == details
    assert not answers


def test_words_from_another_language_become_french(api, session, transport):
    message = "Euh, non, pas le mesh. I want it to cover my face a little bit."
    fixed = "Non, pas de mèches. Je veux qu'elle couvre un peu mon visage."

    def corrections(request):
        return response(request, {"corrected_text": fixed, "correction_details": []})

    transport(providers.mock_response, corrections)
    result = api.post("/chat", json={"session_id": session, "message": message}).json()
    assert result["corrected_text"] == fixed
    assert result["correction_details"]


@pytest.mark.parametrize("text", ["Euh, j'aime le café.", "J’aime, euh, le café !"])
def test_hesitations_and_apostrophes_are_not_mistakes(api, session, transport, text):
    fixed = "J’aime le café." if "'" in text else "J'aime le café."
    transport(providers.mock_response, lambda request: response(request, {"corrected_text": fixed}))
    result = api.post("/chat", json={"session_id": session, "message": text}).json()
    assert not result["corrected_text"] and not result["correction_details"]


def test_unchecked_message_is_reported_after_one_retry(api, session, transport):
    calls = []

    def corrections(request):
        calls.append(request)
        return response(request, {"corrected_text": ""})

    transport(providers.mock_response, corrections)
    result = api.post("/chat", json={"session_id": session, "message": SOURCE})
    assert result.status_code == 502
    assert len(calls) == 2
    assert len(api.get(f"/sessions/{session}").json()["messages"]) == 1


def test_two_current_utterances_can_legitimately_have_the_same_corrected_version(
    api, session, transport
):
    data = corrected()
    transport(providers.mock_response, lambda request: response(request, data))
    assert api.post("/chat", json={"session_id": session, "message": SOURCE}).status_code == 200
    data = {
        **corrected(),
        "correction_source": "tu utilise quand il pleut",
        "correction_details": DETAILS[:1],
    }
    assert (
        api.post(
            "/chat", json={"session_id": session, "message": data["correction_source"]}
        ).status_code
        == 200
    )


def test_lookup_uses_context_without_changing_chat_history(api, session, transport):
    calls = []

    def handler(request):
        calls.append(json.loads(request.content))
        return response(request, {"meaning": "在这里指下雨。", "example": "Il pleut aujourd’hui."})

    transport(handler)
    result = api.post("/lookup", json={"text": "pleut", "context": CORRECTED, "language": "zh"})
    assert result.status_code == 200
    assert "下雨" in result.json()["meaning"]
    sent = json.loads(calls[0]["messages"][-1]["content"])
    assert sent == {"text": "pleut", "context": CORRECTED}
    assert len(api.get(f"/sessions/{session}").json()["messages"]) == 1


@pytest.mark.parametrize(
    "data",
    [
        {"text": " ", "context": " "},
        {"text": "ailleurs", "context": "Bonjour"},
        {"text": "a" * 201, "context": "a" * 201},
        {"text": "Bonjour", "context": "Bonjour", "language": "fr"},
    ],
)
def test_invalid_lookup_inputs_are_rejected_before_provider(api, data, monkeypatch):
    async def forbidden(*args):
        pytest.fail("Invalid lookup must not contact the provider")

    monkeypatch.setattr(providers, "lookup_expression", forbidden)
    assert api.post("/lookup", json=data).status_code == 422


def test_malformed_lookup_is_a_safe_failure(api, transport):
    transport(lambda request: response(request, {"meaning": "", "example": ""}))
    assert api.post("/lookup", json={"text": "Bonjour", "context": "Bonjour"}).status_code == 502


def test_custom_guessing_target_and_expanded_library_never_leak_to_model(api, transport):
    calls = []

    def handler(request):
        calls.append(json.loads(request.content))
        return providers.mock_response(request)

    transport(handler)
    created = api.post(
        "/sessions",
        json={
            "topic": "challenge_describe",
            "options": {"challenge": {"seed": 40, "custom_target": "un accordéon"}},
        },
    )
    assert created.status_code == 200
    session_id = created.json()["id"]
    assert (
        api.get(f"/sessions/{session_id}").json()["options"]["challenge"]["custom_target"]
        == "un accordéon"
    )
    assert (
        api.post(
            "/chat", json={"session_id": session_id, "message": "C’est un instrument."}
        ).status_code
        == 200
    )
    assert "accordéon" not in json.dumps(calls, ensure_ascii=False)
    assert "custom_target" not in json.dumps(calls)


@pytest.mark.parametrize(
    "topic, config",
    [
        ("challenge_describe", {"seed": 1000}),
        ("challenge_story", {"seed": 1000}),
        ("challenge_debate", {"custom_target": "secret"}),
        ("challenge_describe", {"custom_target": " "}),
    ],
)
def test_custom_guessing_validation(api, topic, config):
    assert (
        api.post("/sessions", json={"topic": topic, "options": {"challenge": config}}).status_code
        == 422
    )


def test_missing_error_list_never_hides_the_correction(api, session, transport):
    calls = []

    def handler(request):
        calls.append(request)
        data = corrected()
        data.pop("correction_details")
        data.pop("correction_source")
        return response(request, data)

    transport(handler, handler)
    assert api.post("/chat", json={"session_id": session, "message": SOURCE}).status_code == 200
    assert len(calls) == 4  # The explanation request is unusable here; the errors still show.
    stored = api.get(f"/sessions/{session}").json()["messages"][-1]
    assert [(item["original"], item["suggestion"]) for item in stored["correction_details"]] == [
        (item["original"], item["suggestion"]) for item in DETAILS
    ]


@pytest.mark.parametrize("drop_detail", [False, True])
def test_english_localization_must_preserve_every_error(api, session, transport, drop_detail):
    english = [
        {**DETAILS[0], "explanation": "With tu, utiliser takes -s."},
        {**DETAILS[1], "explanation": "Use the verb pleuvoir: il pleut."},
    ]

    def handler(request):
        payload = json.loads(request.content)
        if "LOCALIZE_FEEDBACK" in payload["messages"][0]["content"]:
            return response(
                request,
                {
                    "correction": "Two verb errors.",
                    "review_prompt": "",
                    "correction_details": english[:1] if drop_detail else english,
                },
            )
        return response(request, corrected())

    transport(handler, handler)
    result = api.post("/chat", json={"session_id": session, "message": SOURCE, "language": "en"})
    assert result.status_code == (502 if drop_detail else 200)
    if not drop_detail:
        assert result.json()["correction_details"] == english
        assert "\n2. pluie" in result.json()["correction"]


def test_gaps_in_the_error_list_are_completed_not_dropped(api, session, transport):
    """Seen live: a right corrected sentence whose list misses edits, or is empty."""
    message = "il est marqué que il manque un papier. Je comprends pas."
    fixed = "il est marqué qu'il manque un papier. Je ne comprends pas."
    known = {
        "original": "Je comprends pas", "suggestion": "Je ne comprends pas", "explanation": "否定",
    }
    noop = {"original": "un papier", "suggestion": "un papier", "explanation": "没变"}
    for details, source, gaps in [([known, noop], message, 1), ([], "", 2), (None, None, 2)]:
        calls = []

        def handler(request, details=details, source=source, gaps=gaps, calls=calls):
            body = json.loads(request.content)
            calls.append(body)
            if "EXPLAIN_CHANGES" in body["messages"][0]["content"]:
                asked = json.loads(body["messages"][1]["content"])["changes"]
                assert len(asked) == gaps
                return response(request, {"explanations": [
                    {"explanation": f"原因{i}", "category": "syntax"} for i in range(len(asked))
                ]})
            return response(request, {
                "reply": "D’accord.", "correction": None, "corrected_text": fixed,
                "correction_source": source, "correction_details": details,
            })

        transport(handler, handler)
        new = api.post("/sessions", json={"topic": "caf"}).json()["id"]
        result = api.post("/chat", json={"session_id": new, "message": message}).json()
        assert result["corrected_text"] == fixed
        assert len(calls) == 3
        found = {(item["original"], item["suggestion"]) for item in result["correction_details"]}
        assert ("que il", "qu'il") in found and len(found) == 2


def test_correction_survives_when_even_its_explanation_fails(api, session, transport):
    def handler(request):
        if "EXPLAIN_CHANGES" in request.content.decode():
            return httpx.Response(500)
        return response(request, {
            "reply": "Bien.", "correction": "", "corrected_text": "Je voudrais un café.",
        })

    transport(handler, handler)
    result = api.post(
        "/chat", json={"session_id": session, "message": "Je voudrais une café."}
    ).json()
    assert result["corrected_text"] == "Je voudrais un café."
    assert "解释暂时没有生成" in result["correction"]


def test_unchanged_sentence_is_never_shown_as_a_mistake(api, session, transport):
    text = "Je voudrais un café."
    transport(providers.mock_response, lambda request: response(request, {
        "reply": "Bien.", "correction": "", "corrected_text": text, "review_prompt": "再说",
    }))
    result = api.post("/chat", json={"session_id": session, "message": text}).json()
    assert not result["corrected_text"] and not result["correction"]


@pytest.mark.parametrize(("current", "corrected", "expected"), [
    ("je mange pas", "je ne mange pas", [("mange", "ne mange")]),
    ("je vais a Paris", "Je vais à Paris.", [("a", "à")]),
    ("je mange", "je mange bien", [("mange", "mange bien")]),
    ("Bonjour !", "bonjour", []),
    ("Pas le mesh. It's not about dyeing.", "Pas de mèches. Ce n'est pas la couleur.", [
        ("le mesh", "de mèches"), ("It's not about dyeing", "Ce n'est pas la couleur"),
    ]),
])
def test_every_edit_is_quoted_from_both_sentences(current, corrected, expected):
    from app.feedback import changed_fragments

    assert changed_fragments(current, corrected) == expected


@pytest.mark.parametrize(("text", "expected"), [
    ("Euh, je veux ça.", "Je veux ça."),
    ("C’est petit, euh, parce que oui.", "C’est petit, parce que oui."),
    ("Oui, euh.", "Oui."),
])
def test_corrected_sentence_drops_hesitations(text, expected):
    from app.feedback import without_fillers

    assert without_fillers(text) == expected


def test_french_explanation_is_rewritten_for_a_chinese_interface(api, session, transport):
    """Seen live with the real model, even though the prompt asks for Chinese."""

    def handler(request):
        if "EXPLAIN_CHANGES" in request.content.decode():
            return response(request, {"explanations": [{"explanation": "café 是阳性名词。"}]})
        return response(request, {"corrected_text": "Je voudrais un café.", "correction_details": [
            {"original": "une", "suggestion": "un", "explanation": "Le mot est masculin."},
        ]})

    def scene(request):
        return handler(request) if b"EXPLAIN" in request.content else providers.mock_response(
            request
        )

    transport(scene, handler)
    body = {"session_id": session, "message": "Je voudrais une café."}
    [detail] = api.post("/chat", json=body).json()["correction_details"]
    assert detail["explanation"] == "café 是阳性名词。"
