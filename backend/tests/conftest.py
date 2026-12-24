import os
import socket

os.environ["MOCK_AI"] = "true"

import httpx  # noqa: E402
import pytest  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from app import main, providers  # noqa: E402


@pytest.fixture(autouse=True)
def no_external_network(monkeypatch):
    monkeypatch.setenv("MOCK_AI", "true")
    monkeypatch.setenv("PARLONS_PUBLIC_SITE", "false")
    monkeypatch.setenv("PARLONS_CLOUD_SITE", "false")

    attempts = []

    def blocked(*_args, **_kwargs):
        attempts.append(True)
        raise AssertionError("Real network access is forbidden in tests")

    monkeypatch.setattr(socket.socket, "connect", blocked)
    monkeypatch.setattr(socket.socket, "connect_ex", blocked)
    yield
    assert not attempts, "A test attempted real networking, even if the app caught the error"


@pytest.fixture
def api(tmp_path, monkeypatch):
    monkeypatch.setattr(main, "DB_PATH", tmp_path / "test.sqlite3")
    main.app.state.provider_transport = httpx.MockTransport(providers.mock_response)
    with TestClient(main.app) as client:
        yield client
    del main.app.state.provider_transport


@pytest.fixture
def session(api):
    response = api.post("/sessions", json={"topic": "cafe"})
    assert response.status_code == 200
    return response.json()["id"]


@pytest.fixture
def transport():
    def set_handler(handler, corrections=providers.mock_response):
        """Each guided turn also checks the message; that request goes to corrections."""

        def route(request):
            checks = b"CORRECT_MESSAGE. " in request.content
            return (corrections if checks else handler)(request)

        main.app.state.provider_transport = httpx.MockTransport(route)

    return set_handler
