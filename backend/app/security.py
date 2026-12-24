"""Invitation-only site gateway with accounts and quotas. Disabled for local development."""

import base64
import hashlib
import hmac
import html
import json
import os
import secrets
import time
from urllib.parse import parse_qs, urlsplit

from fastapi import HTTPException
from starlette.datastructures import Headers
from starlette.responses import HTMLResponse, JSONResponse, RedirectResponse, Response

from app import accounts

COOKIE = "parlons_session"
USER_COOKIE = "parlons_user"  # Not a credential: lets the browser keep accounts' data apart.
SESSION_SECONDS = 30 * 86400
API_PREFIXES = (
    "/sessions",
    "/chat",
    "/speech",
    "/health",
    "/voices",
    "/translate",
    "/rewrite",
    "/help",
    "/prepare",
    "/debrief",
    "/notebook",
    "/account",
)
MAX_BODY = 9 * 1024 * 1024


def public_enabled():
    return os.getenv("PARLONS_PUBLIC_SITE", "false").lower() == "true"


def settings():
    password = os.getenv("SITE_PASSWORD", "")
    secret = os.getenv("SESSION_SECRET", "")
    if len(password.strip()) < 12 or len(password) > 256:
        raise RuntimeError("SITE_PASSWORD must contain 12–256 characters")
    if len(secret) < 32:
        raise RuntimeError("SESSION_SECRET must contain at least 32 characters")
    limits = {}
    for name, default in [
        ("MAX_CALLS_PER_MINUTE", 60),
        ("MAX_CALLS_PER_DAY", 600),
        ("USER_CALLS_PER_MINUTE", 20),
        ("USER_CALLS_PER_DAY", 150),
    ]:
        value = int(os.getenv(name, str(default)))
        if value < 1 or value > 10000:
            raise RuntimeError(f"{name} must be between 1 and 10000")
        limits[name] = value
    accounts.max_users()
    return password, secret, limits


def init_tables(db):
    db.execute(
        "CREATE TABLE IF NOT EXISTS site_limits "
        "(bucket TEXT PRIMARY KEY, count INTEGER NOT NULL, expires_at INTEGER NOT NULL)"
    )


def signature(payload):
    password, secret, _ = settings()
    key = hmac.digest(secret.encode(), password.encode(), "sha256")
    return hmac.new(key, payload.encode(), hashlib.sha256).hexdigest()


def make_session(user):
    payload = (
        base64.urlsafe_b64encode(
            json.dumps(
                {
                    "exp": int(time.time()) + SESSION_SECONDS,
                    "uid": user["id"],
                    "v": accounts.password_version(user),
                    "nonce": secrets.token_hex(16),
                }
            ).encode()
        )
        .decode()
        .rstrip("=")
    )
    return payload + "." + signature(payload)


def session_user(token, db_factory):
    """Return the signed-in user, or None for any invalid, expired or revoked session."""
    if not token or len(token) > 512:
        return None
    try:
        payload, supplied = token.split(".", 1)
        if not hmac.compare_digest(supplied, signature(payload)):
            return None
        data = json.loads(base64.urlsafe_b64decode(payload + "=" * (-len(payload) % 4)))
        if (
            not isinstance(data, dict)
            or type(data.get("exp")) is not int
            or data["exp"] <= time.time()
            or not isinstance(data.get("uid"), str)
            or not isinstance(data.get("v"), str)
        ):
            return None
    except (ValueError, TypeError, UnicodeError):
        return None
    with db_factory() as db:
        user = accounts.get_user(db, data["uid"])
    if not user or not hmac.compare_digest(data["v"], accounts.password_version(user)):
        return None
    return user


def take_limits(db_factory, limits):
    """Reserve all fixed-window counters atomically, before any provider request."""
    timestamp = int(time.time())
    with db_factory() as db:
        db.execute("BEGIN IMMEDIATE")
        db.execute("DELETE FROM site_limits WHERE expires_at <= ?", (timestamp,))
        buckets = []
        for label, seconds, maximum in limits:
            start = timestamp // seconds * seconds
            bucket = f"{label}:{start}"
            row = db.execute("SELECT count FROM site_limits WHERE bucket=?", (bucket,)).fetchone()
            if row and row[0] >= maximum:
                return start + seconds - timestamp
            buckets.append((bucket, start + seconds))
        for bucket, end in buckets:
            db.execute(
                "INSERT INTO site_limits VALUES (?, 1, ?) "
                "ON CONFLICT(bucket) DO UPDATE SET count = count + 1",
                (bucket, end),
            )
    return None


def charge(db_factory, owner):
    """Reserve one paid provider call against the person's and the whole site's quota."""
    if not public_enabled():
        return
    _, _, limits = settings()
    retry = take_limits(
        db_factory,
        [
            (f"user-minute:{owner}", 60, limits["USER_CALLS_PER_MINUTE"]),
            (f"user-day:{owner}", 86400, limits["USER_CALLS_PER_DAY"]),
            ("provider-minute", 60, limits["MAX_CALLS_PER_MINUTE"]),
            ("provider-day", 86400, limits["MAX_CALLS_PER_DAY"]),
        ],
    )
    if retry:
        raise HTTPException(
            429,
            "[site_quota]：练习次数暂时用完了，请稍后再试。"
            if retry <= 60
            else "[site_quota]：今天的练习次数用完了，明天再来吧。",
            headers={"Retry-After": str(retry)},
        )


def usage(db, owner):
    """Today's paid calls for one person, for display only."""
    _, _, limits = settings()
    start = int(time.time()) // 86400 * 86400
    row = db.execute(
        "SELECT count FROM site_limits WHERE bucket=?", (f"user-day:{owner}:{start}",)
    ).fetchone()
    return {"used": row[0] if row else 0, "limit": limits["USER_CALLS_PER_DAY"]}


ERRORS = {
    "credentials": ("用户名或密码不正确，请重试。", "Incorrect username or password."),
    "invite": ("邀请码不正确，请向站长确认。", "Incorrect invitation code."),
    "username_format": (
        "用户名需为 2–30 个字符，可用文字、数字、点、横线和下划线。",
        "Use 2–30 letters, digits, dots, hyphens or underscores for the username.",
    ),
    "username_taken": ("这个用户名已被使用。", "That username is taken."),
    "password_length": ("密码需为 8–128 个字符。", "Use 8–128 characters for the password."),
    "site_full": ("名额已满，请联系站长。", "This site is full. Contact its owner."),
}


LOGIN_STYLE = """
*{box-sizing:border-box}body{margin:0;background:#f7f7f2;color:#283d36;
font-family:Arial,'PingFang SC',sans-serif;min-height:100dvh;display:grid;place-items:center;
padding:24px}main{width:100%;max-width:410px;background:white;border:1px solid #e2e6db;
border-radius:22px;padding:38px;box-shadow:0 14px 60px #243c2d08}
.brand{font:38px Georgia,serif;letter-spacing:-2px}.brand span{color:#d4755c}
small{display:block;color:#859078;font-size:10px;letter-spacing:2px;margin:10px 0 35px}
h1{font-size:23px;font-weight:500;margin:0 0 12px}p{font-size:13px;line-height:1.8;color:#7d8c73}
label{display:block;font-size:12px;margin:24px 0 8px}input{width:100%;border:1px solid #dce3d3;
border-radius:9px;padding:13px;font:16px Arial;background:#fbfcf8}
button{width:100%;border:0;border-radius:9px;background:#254c3f;color:white;
padding:14px;margin-top:17px;font:14px Arial;cursor:pointer}button:hover{background:#193c2e}
input:focus-visible,button:focus-visible{outline:3px solid #cfaa82;outline-offset:3px}
.error{color:#a45f45;background:#fcf0e7;border-radius:8px;padding:10px}
footer{font-size:11px;color:#9aab8f;margin-top:24px;line-height:1.8}
.switch{text-align:center}a{color:#254c3f}
"""


def login_page(error="", language="zh", register=False, username=""):
    def t(zh, en):
        return en if language == "en" else zh

    message = ERRORS[error][language == "en"] if error else ""
    title = t("创建账号", "Create your account") if register else t("登录", "Log in")
    fields = [
        ("username", t("用户名", "Username"), "text", "username", 30),
        (
            "password",
            t("密码（至少 8 位）", "Password (at least 8 characters)")
            if register
            else t("密码", "Password"),
            "password",
            "new-password" if register else "current-password",
            128,
        ),
    ]
    if register:
        fields.append(("invite", t("邀请码", "Invitation code"), "password", "off", 256))
    inputs = "".join(
        f'<label for="{name}">{label}</label><input id="{name}" name="{name}" type="{kind}" '
        f'autocomplete="{complete}" maxlength="{length}" required'
        + (f' value="{html.escape(username, quote=True)}"' if name == "username" else "")
        + ">"
        for name, label, kind, complete, length in fields
    )
    here = "/auth/register" if register else "/auth/login"
    other = "/auth/login" if register else "/auth/register"
    other_label = (
        t("已有账号？去登录", "Have an account? Log in")
        if register
        else t("第一次来？用邀请码创建账号", "New here? Create an account with an invitation code")
    )
    welcome = t("欢迎回到你的法语空间。", "Welcome to your French space.")
    intro = t(
        "你的对话和笔记只属于你的账号。请用一个没在别处用过的密码；忘记密码需要联系站长重置。",
        "Your conversations and notes belong to your account only. Choose a password you do not "
        "use elsewhere; the site owner can reset a forgotten one.",
    )
    footer = t(
        "发送、转写和朗读会使用站点的 API 额度。对话文字会保存在站长的服务器上。",
        "Sending, transcribing and playback use this site's API credits. Conversation text is "
        "stored on the site owner's server.",
    )
    alert = f'<p class="error" role="alert">{message}</p>' if message else ""
    return HTMLResponse(
        f"""<!doctype html><html lang="{t("zh-CN", "en")}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Parlons AI</title><style>{LOGIN_STYLE}</style></head><body><main>
<div class="brand">parlons<span> .</span></div><small>UN PEU, CHAQUE JOUR</small>
<h1>{title if register else welcome}</h1><p>{intro}</p>{alert}
<form method="post" action="{here}">{inputs}<button type="submit">{title} →</button></form>
<p class="switch"><a href="{other}">{other_label}</a></p><footer>{footer}</footer>
<p><a href="{here}?lang=en">English</a> · <a href="{here}?lang=zh">中文</a></p>
</main></body></html>"""
    )


def secure_headers(response):
    response.headers.update(
        {
            "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff",
            "X-Frame-Options": "DENY",
            "Referrer-Policy": "same-origin",
            "Permissions-Policy": "microphone=(self), camera=()",
            "Content-Security-Policy": (
                "default-src 'self'; script-src 'self' 'unsafe-inline'; "
                "style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
                "media-src 'self' blob:; connect-src 'self'; "
                "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"
            ),
        }
    )
    return response


def signed_out():
    response = RedirectResponse("/auth/login", status_code=303)
    for name, private in [(COOKIE, True), (USER_COOKIE, False)]:
        response.delete_cookie(name, path="/", secure=True, httponly=private, samesite="strict")
    return response


class PublicSiteMiddleware:
    def __init__(self, app, db_factory):
        self.app = app
        self.db_factory = db_factory

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http" or not public_enabled():
            return await self.app(scope, receive, send)
        site_password, _, _ = settings()
        scope = dict(scope)
        path = scope["path"]
        if path.startswith("/api/backend/"):
            path = path[len("/api/backend") :]
            scope["path"] = path
            scope["raw_path"] = path.encode()
        path = path.rstrip("/") or "/"
        method = scope["method"]
        headers = Headers(scope=scope)

        async def respond(response):
            await secure_headers(response)(scope, receive, send)

        if path == "/health/live" and method in {"GET", "HEAD"}:
            return await respond(JSONResponse({"status": "ok"}))
        if method not in {"GET", "HEAD", "OPTIONS"}:
            origin = headers.get("origin")
            if (origin and urlsplit(origin).netloc != headers.get("host")) or headers.get(
                "sec-fetch-site"
            ) == "cross-site":
                return await respond(JSONResponse({"detail": "Cross-site request blocked"}, 403))
        language_cookie = next(
            (
                part.strip().partition("=")[2]
                for part in headers.get("cookie", "").split(";")
                if part.strip().startswith("parlons_language=")
            ),
            "zh",
        )
        language = "en" if language_cookie == "en" else "zh"
        auth_forms = {"/auth/login", "/auth/register"}
        if path in auth_forms and method == "GET":
            selected = parse_qs(scope.get("query_string", b"").decode(errors="replace")).get(
                "lang", [language]
            )[0]
            language = "en" if selected == "en" else "zh"
            response = login_page(language=language, register=path == "/auth/register")
            response.set_cookie(
                "parlons_language", language, max_age=31536000, secure=True, samesite="strict"
            )
            return await respond(response)
        cookies = {}
        for pair in headers.get("cookie", "").split(";"):
            name, separator, value = pair.strip().partition("=")
            if separator:
                cookies[name] = value
        user = session_user(cookies.get(COOKIE), self.db_factory)
        if path not in auth_forms and not user:
            response = (
                JSONResponse({"detail": "Login required"}, 401)
                if path.startswith(API_PREFIXES)
                else RedirectResponse("/auth/login", status_code=303)
            )
            return await respond(response)
        if path == "/auth/logout" and method == "POST":
            return await respond(signed_out())
        if path in auth_forms and method != "POST":
            return await respond(JSONResponse({"detail": "Method not allowed"}, 405))

        # Cap the body before multipart parsing or disk spooling, including chunked requests.
        maximum = 4096 if path in auth_forms else MAX_BODY
        try:
            if int(headers.get("content-length", "0")) > maximum:
                return await respond(JSONResponse({"detail": "Request too large"}, 413))
        except ValueError:
            return await respond(JSONResponse({"detail": "Invalid content length"}, 400))
        body = bytearray()
        if method not in {"GET", "HEAD", "OPTIONS"}:
            while True:
                message = await receive()
                if message["type"] == "http.disconnect":
                    return
                body.extend(message.get("body", b""))
                if len(body) > maximum:
                    return await respond(JSONResponse({"detail": "Request too large"}, 413))
                if not message.get("more_body", False):
                    break
        if path in auth_forms:
            register = path == "/auth/register"
            try:
                form = parse_qs(body.decode())
            except UnicodeError:
                form = {}
            username, password, invite = (
                form.get(name, [""])[0] for name in ("username", "password", "invite")
            )
            # Bounded per account name as well as globally; the name is hashed, never stored raw.
            name_key = hashlib.sha256(username.strip().casefold().encode()).hexdigest()[:24]
            retry = take_limits(
                self.db_factory, [(f"login:{name_key}", 60, 10), ("login-all", 60, 60)]
            )
            if retry:
                return await respond(
                    JSONResponse(
                        {"detail": "Too many login attempts"}, 429, {"Retry-After": str(retry)}
                    )
                )
            error = ""
            with self.db_factory() as db:
                if not register:
                    user = accounts.authenticate(db, username, password)
                    error = "" if user else "credentials"
                elif not hmac.compare_digest(invite.encode(), site_password.encode()):
                    error = "invite"
                else:
                    try:
                        user = accounts.create_user(db, username, password)
                    except accounts.AccountError as exc:
                        error = str(exc)
            if error:
                response = login_page(error, language, register, username[:30])
                response.status_code = 400 if register else 401
                return await respond(response)
            response = RedirectResponse("/", status_code=303)
            for name, value, private in [
                (COOKIE, make_session(user), True),
                (USER_COOKIE, user["id"], False),
            ]:
                response.set_cookie(
                    name,
                    value,
                    max_age=SESSION_SECONDS,
                    path="/",
                    secure=True,
                    httponly=private,
                    samesite="strict",
                )
            return await respond(response)
        scope["parlons_owner"] = user["id"]

        delivered = False

        async def replay():
            nonlocal delivered
            if not delivered:
                delivered = True
                return {"type": "http.request", "body": bytes(body), "more_body": False}
            return await receive()

        async def guarded_send(message):
            if message["type"] == "http.response.start":
                response = secure_headers(Response())
                overridden = {name for name, _ in response.raw_headers}
                message = dict(message)
                message["headers"] = [
                    (name, value)
                    for name, value in message.get("headers", [])
                    if name.lower() not in overridden and name.lower() != b"content-length"
                ] + [
                    (name, value)
                    for name, value in response.raw_headers
                    if name != b"content-length"
                ]
            await send(message)

        await self.app(scope, replay, guarded_send)
