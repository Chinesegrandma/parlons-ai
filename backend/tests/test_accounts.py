"""Accounts, isolation between people, and quotas on a shared site."""

import pytest
from fastapi.testclient import TestClient
from test_private_site import PASSWORD, login, private_api, register  # noqa: F401

from app import main


@pytest.fixture
def two(private_api):  # noqa: F811
    other = TestClient(main.app, base_url="https://testserver", follow_redirects=False)
    login(private_api, "lin")
    login(other, "wei")
    yield private_api, other
    other.close()


@pytest.mark.parametrize(
    "fields,message",
    [
        ({"invite": "wrong"}, "邀请码不正确"),
        ({"password": "short"}, "密码需为"),
        ({"username": "<script>"}, "用户名需为"),
        ({"username": "LIN"}, "已被使用"),
    ],
)
def test_registration_errors(private_api, fields, message):  # noqa: F811
    login(private_api, "lin")
    response = register(private_api, **{"username": "someone", **fields})
    assert response.status_code == 400
    assert message in response.text
    assert "<script>" not in response.text


def test_site_capacity(private_api, monkeypatch):  # noqa: F811
    monkeypatch.setenv("MAX_USERS", "1")
    login(private_api, "lin")
    assert "名额已满" in register(private_api, "wei").text


def test_password_is_hashed_and_login_works(private_api):  # noqa: F811
    login(private_api, "lin")
    with main.connect() as db:
        assert "account-pass-1" not in str(dict(db.execute("SELECT * FROM users").fetchone()))
    private_api.post("/auth/logout")
    assert private_api.get("/account").status_code == 401
    data = {"username": "Lin", "password": "account-pass-1"}
    assert private_api.post("/auth/login", data=data).status_code == 303
    assert private_api.get("/account").json()["username"] == "lin"


def test_people_cannot_reach_each_others_data(two):
    lin, wei = two
    session = lin.post("/sessions", json={"topic": "cafe"}).json()["id"]
    lin.post("/chat", json={"session_id": session, "message": "Bonjour"})
    lin.post("/notebook", json={"version": 0, "data": {"secret": 1}})
    audio = {"file": ("a.webm", b"x", "audio/webm")}
    assert wei.get("/sessions").json()["sessions"] == []
    assert wei.get("/notebook").json()["data"] is None
    for response in [
        wei.get(f"/sessions/{session}"),
        wei.get(f"/sessions/{session}/messages"),
        wei.get(f"/sessions/{session}/review"),
        wei.post(f"/sessions/{session}/review", json={}),
        wei.post(f"/sessions/{session}/delete"),
        wei.post("/chat", json={"session_id": session, "message": "x"}),
        wei.post("/help", json={"session_id": session}),
        wei.post("/speech/transcribe", data={"session_id": session}, files=audio),
        wei.post("/sessions", json={"id": session, "topic": "cafe"}),
    ]:
        assert response.status_code == 404
    assert len(lin.get("/sessions").json()["sessions"]) == 1


def test_one_person_cannot_use_up_everyones_quota(two, monkeypatch):
    lin, wei = two
    monkeypatch.setenv("USER_CALLS_PER_DAY", "2")
    body = {"text": "Bonjour"}
    assert [lin.post("/translate", json=body).status_code for _ in range(3)] == [200, 200, 429]
    assert wei.post("/translate", json=body).status_code == 200
    assert lin.get("/account").json()["usage"] == {"used": 2, "limit": 2}


@pytest.mark.parametrize(
    "path,body",
    [
        ("/translate", {"text": "Bonjour"}),
        ("/rewrite", {"text": "Bonjour", "style": "polite"}),
        ("/prepare", {"situation": "x"}),
        ("/debrief", {"notes": "x"}),
        ("/speech/synthesize", {"text": "x"}),
    ],
)
def test_every_paid_operation_counts(two, monkeypatch, path, body):
    lin, _ = two
    monkeypatch.setenv("MAX_CALLS_PER_DAY", "1")
    assert lin.post(path, json=body).status_code == 200
    response = lin.post(path, json=body)
    assert response.status_code == 429
    assert int(response.headers["retry-after"]) > 0


def test_cached_phrases_and_invalid_requests_are_free(two, monkeypatch):
    lin, wei = two
    monkeypatch.setenv("MAX_CALLS_PER_DAY", "1")
    assert lin.post("/translate", json={"text": ""}).status_code == 422
    body = {"text": "Bonjour", "reusable": True}
    assert lin.post("/speech/synthesize", json=body).status_code == 200
    assert wei.post("/speech/synthesize", json=body).status_code == 200


def test_account_deletion_erases_everything_after_password_check(two):
    lin, wei = two
    session = lin.post("/sessions", json={"topic": "cafe"}).json()["id"]
    lin.post("/chat", json={"session_id": session, "message": "Bonjour"})
    lin.post("/notebook", json={"version": 0, "data": {}})
    assert lin.post("/account/delete", json={"password": "wrong"}).status_code == 403
    assert lin.post("/account/delete", json={"password": "account-pass-1"}).status_code == 200
    assert lin.get("/account").status_code == 401
    with main.connect() as db:
        for table in ("sessions", "messages", "notebooks"):
            assert db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0] == 0
        assert db.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 1
    assert wei.get("/account").status_code == 200


def test_local_mode_has_no_account(api):
    assert api.get("/account").json() == {"username": None}
    assert api.post("/account/delete", json={"password": "x"}).status_code == 409


def test_invitation_code_is_not_a_login(private_api):  # noqa: F811
    data = {"username": "", "password": PASSWORD}
    assert private_api.post("/auth/login", data=data).status_code == 401
