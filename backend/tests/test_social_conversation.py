"""Prompt/context contracts only; real conversational quality is not evaluated."""

import json

import pytest

from app import providers
from app.main import CATALOG
from app.rhythm import BEATS, SERIOUS, SERIOUS_SCENES, SERVICE, SOCIAL, STORIES, TOUCHES
from app.social import SOCIAL_CONVERSATION


@pytest.mark.parametrize("topic", ["daily", "friends", "invite", "decline", "self_intro"])
@pytest.mark.parametrize("mode", ["guided", "conversation"])
def test_social_interest_guidance_is_present_in_both_modes(api, transport, topic, mode):
    calls = []

    def handler(request):
        calls.append(json.loads(request.content))
        return providers.mock_response(request)

    transport(handler)
    session = api.post("/sessions", json={"topic": topic}).json()["id"]
    text = "En semaine, je prépare un entretien, donc plutôt samedi."
    result = api.post("/chat", json={"session_id": session, "message": text, "practice_mode": mode})
    assert result.status_code == 200
    assert SOCIAL_CONVERSATION in calls[0]["messages"][0]["content"]
    assert calls[0]["messages"][-2] == {"role": "user", "content": text}


@pytest.mark.parametrize("topic", ["bank_card", "doctor", "teacher", "interview"])
def test_formal_scenarios_do_not_acquire_friend_guidance(api, transport, topic):
    calls = []

    def handler(request):
        calls.append(json.loads(request.content))
        return providers.mock_response(request)

    transport(handler)
    session = api.post("/sessions", json={"topic": topic}).json()["id"]
    assert api.post("/chat", json={"session_id": session, "message": "Bonjour"}).status_code == 200
    assert "SOCIAL_LIFE" not in calls[0]["messages"][0]["content"]


@pytest.mark.parametrize(
    "options",
    [
        {"situation": "Formal interview with an employer"},
        {"review_targets": ["Je souhaiterais ouvrir un compte."]},
    ],
)
def test_custom_and_review_situations_keep_their_selected_role(api, transport, options):
    calls = []

    def handler(request):
        calls.append(json.loads(request.content))
        return providers.mock_response(request)

    transport(handler)
    session = api.post("/sessions", json={"topic": "daily", "options": options}).json()["id"]
    assert api.post("/chat", json={"session_id": session, "message": "Bonjour"}).status_code == 200
    assert "SOCIAL_LIFE" not in calls[0]["messages"][0]["content"]


def test_followup_context_preserves_personal_detail_and_original_agenda(api, transport):
    calls = []

    def handler(request):
        calls.append(json.loads(request.content))
        return providers.mock_response(request)

    transport(handler)
    session = api.post("/sessions", json={"topic": "invite"}).json()["id"]
    first = "En semaine, je prépare un entretien, donc plutôt samedi."
    assert api.post("/chat", json={"session_id": session, "message": first}).status_code == 200
    assert (
        api.post(
            "/chat", json={"session_id": session, "message": "Un poste d’ingénieur."}
        ).status_code
        == 200
    )
    assert any(item["role"] == "user" and item["content"] == first for item in calls[1]["messages"])
    assert calls[1]["messages"][-2]["content"] == "Un poste d’ingénieur."


def closing_messages(api, transport, topic, turns, **body):
    calls = []

    def handler(request):
        calls.append(json.loads(request.content))
        return providers.mock_response(request)

    transport(handler)
    session = api.post("/sessions", json={"topic": topic, **body}).json()["id"]
    for turn in range(turns):
        sent = api.post("/chat", json={"session_id": session, "message": f"Oui, merci {turn}."})
        assert sent.status_code == 200
    return [call["messages"][-1]["content"] for call in calls]


def test_a_host_shares_then_picks_up_the_learners_story(api, transport):
    beats = BEATS["dinner_guest"]
    closings = closing_messages(api, transport, "dinner_guest", 5)
    assert all(SOCIAL.strip() in text for text in closings)
    assert [beat for beat in beats if beat in closings[0]] == [beats[0]]
    assert "ne parle QUE de ce qu’il vient de dire" in closings[1]
    assert not any(beat in closings[1] for beat in beats)
    assert beats[1] in closings[2] and beats[2] in closings[4]


def test_a_finished_scene_and_free_chat_still_have_something_to_talk_about(api, transport):
    for topic, turns in (("apero", 2 * len(BEATS["apero"]) + 1), ("daily", 1)):
        last = closing_messages(api, transport, topic, turns)[-1]
        assert any(story in last for story in STORIES)


@pytest.mark.parametrize(
    "topic,options,rule",
    [
        ("bank_card", {}, SERVICE),
        ("dinner_guest", {"situation": "Je rends un colis à la poste."}, SERVICE),
        ("emergency_call", {}, SERIOUS),
    ],
)
def test_errands_come_first_and_emergencies_stay_serious(api, transport, topic, options, rule):
    first, second = closing_messages(api, transport, topic, 2, options=options)
    assert rule.strip() in first and rule.strip() in second
    assert ("touche personnelle" in second) == (topic == "bank_card")
    assert "humour" not in SERIOUS


def test_every_scene_has_its_own_rhythm_and_challenges_keep_their_rules(api, transport):
    [text] = closing_messages(api, transport, "challenge_debate", 1)
    assert "RYTHME" not in text
    scenes = {scene["id"] for scene in CATALOG if scene["category"] != "challenge"}
    groups = [set(BEATS), set(TOUCHES), SERIOUS_SCENES, {"daily"}]
    assert set.union(*groups) == scenes
    assert sum(map(len, groups)) == len(scenes)


def test_replies_do_not_all_open_alike_and_leave_room_between_questions():
    from app.rhythm import rhythm

    def closing(topic, turn, *said):
        return rhythm(topic, turn, True, True, "B1-B2", "x", said)

    assert "AUCUNE question" in closing("apero", 1, "Ah, super ! Et toi ?")
    assert "AUCUNE question" not in closing("apero", 2, "Ah, super ! Et toi ?")
    assert "« Ah »" in closing("apero", 1, "Ah, super.") and "« Ah »" in closing("caf", 1, "Ah.")
    assert "AUCUNE question" in closing("market", 3, "Combien ?", "Des pommes ?")
    assert "AUCUNE question" not in closing("caf", 3, "Votre nom ?", "Le bail ?")


def test_a_running_joke_rests_and_only_the_partner_uses_the_chat_model(
    api, session, transport, monkeypatch
):
    from app.rhythm import rhythm

    worn = rhythm("daily", 2, True, True, "B1-B2", "x", ("Bon.", "Gérard me juge."))
    assert "ne mentionne pas Gérard" in worn
    monkeypatch.setenv("OPENAI_CHAT_MODEL", "lively")
    models = {}

    def scene(request):
        models["scene"] = json.loads(request.content)["model"]
        return providers.mock_response(request)

    def check(request):
        models["check"] = json.loads(request.content)["model"]
        return providers.mock_response(request)

    transport(scene, check)
    assert api.post("/chat", json={"session_id": session, "message": "Oui."}).status_code == 200
    assert models["scene"] == "lively" and models["check"] != "lively"


def test_every_reply_is_reminded_of_the_register_of_the_scene():
    from app.rhythm import rhythm

    for topic, rule in (("hairdresser", "vouvoie-le"), ("friends", "tutoie-le")):
        assert rule in rhythm(topic, 1, True, True, "B1-B2", "x")
    own = rhythm("friends", 1, False, True, "B1-B2", "x")
    assert "vouvoie-le" not in own and "tutoie-le" not in own


def test_a_request_or_a_lost_learner_never_gets_an_unrelated_joke():
    """Seen live: a dessert request answered with anxious wooden figures and a broken pun."""
    from app.rhythm import rhythm

    def closing(topic, turn, heard):
        said = ("Voilà.", "Bonsoir ?")
        return rhythm(topic, turn, True, True, "B1-B2", "x", said, heard)

    touches = TOUCHES["christmas_market"]
    for turn in range(6):
        assert not any(
            touch in closing("christmas_market", turn, "Je cherche un dessert.")
            for touch in touches
        )
    assert touches[0] in closing("christmas_market", 1, "C’est joli ici.")
    for bye in ("Merci, bonne soirée !", "Au revoir", "Bonne journée à vous aussi !"):
        assert "il te dit au revoir" in closing("christmas_market", 3, bye)
    assert "il te dit au revoir" not in closing("friends", 3, "J’ai passé une bonne soirée.")
    assert "n’a pas compris" not in closing("friends", 3, "J’aime comprendre les gens.")
    for heard in ("Je comprends pas.", "Quoi ?", "看不懂，什么意思？"):
        for topic in ("christmas_market", "friends", "emergency_call"):
            text = closing(topic, 2, heard)
            assert "n’a pas compris" in text and BEATS["friends"][1] not in text
    assert BEATS["friends"][1] in closing("friends", 2, "Oui, c’est vrai.")
    assert BEATS["friends"][1] not in closing("friends", 2, "Et toi, tu fais quoi ?")


def test_the_partner_sells_what_the_learner_sees(api, transport):
    from pathlib import Path

    app = Path(providers.__file__).parent
    shown = app.parents[1] / "frontend/lib"
    for name in ("brasserie", "cafe", "christmas", "bakery", "cheese", "market", "hairdresser",
                 "flea"):
        name += ".json"
        assert (app / name).read_text("utf-8") == (shown / name).read_text("utf-8")
    prompts = []

    def scene(request):
        prompts.append(json.loads(request.content)["messages"][0]["content"])
        return providers.mock_response(request)

    transport(scene)
    for options in ({}, {"situation": "Je rends un cadeau cassé."}):
        created = api.post("/sessions", json={"topic": "christmas_market", "options": options})
        body = {"session_id": created.json()["id"], "message": "Bonsoir."}
        assert api.post("/chat", json=body).status_code == 200
    assert "Vin chaud (Cannelle, orange, 5 €)" in prompts[0] and "ton stand" in prompts[0]
    assert "Vin chaud (" not in prompts[1]
    for topic, line in (
        ("bakery", "Croissant (Au beurre, 2 €)"),
        ("cheese_shop", "Munster (Vache, odeur très forte, 6 € la pièce)"),
        ("market", "Bananes (Bien mûres ou encore vertes, 2 € le kilo, donc 1 € la livre)"),
        ("hairdresser", "Les pointes (Un ou deux centimètres)"),
        ("flea_market", "on marchande"),
    ):
        session = api.post("/sessions", json={"topic": topic}).json()["id"]
        body = {"session_id": session, "message": "Bonjour."}
        assert api.post("/chat", json=body).status_code == 200
        assert line in prompts[-1]


def test_an_allergy_is_answered_honestly_and_never_with_an_anecdote():
    from app.rhythm import rhythm

    for heard in ("Je suis allergique au gluten.", "Je mange pas de porc.", "C’est sans lactose ?"):
        text = rhythm("bakery", 1, True, True, "B1-B2", "x", ("Voilà.",), heard)
        assert "ne propose AUCUN autre article" in text
        assert not any(touch in text for touch in TOUCHES["bakery"])
    assert "AUCUN autre" not in rhythm("bakery", 1, True, True, "B1-B2", "x", (), "Une baguette.")
