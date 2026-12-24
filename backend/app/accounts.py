"""Username/password accounts, used only when the site is shared publicly.

The site password doubles as the invitation code for creating an account. Local
development has no accounts: everything belongs to the empty LOCAL_OWNER.
"""

import hashlib
import hmac
import os
import re
import secrets
from datetime import datetime, timezone

LOCAL_OWNER = ""
USERNAME = re.compile(r"[\w.-]{2,30}")
MIN_PASSWORD, MAX_PASSWORD = 8, 128


class AccountError(ValueError):
    """Carries a short machine-readable reason, translated by the login page."""


def init_tables(db):
    db.execute(
        "CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, username TEXT NOT NULL, "
        "username_key TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, created_at TEXT NOT NULL)"
    )


def max_users():
    value = int(os.getenv("MAX_USERS", "50"))
    if not 1 <= value <= 10000:
        raise RuntimeError("MAX_USERS must be between 1 and 10000")
    return value


def hash_password(password, salt=None):
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
    return f"{salt.hex()}${digest.hex()}"


# Verified against when a username is unknown, so both failures take similar time.
DUMMY_HASH = hash_password("no-such-account")


def verify_password(password, stored):
    salt = bytes.fromhex(stored.split("$", 1)[0])
    return hmac.compare_digest(hash_password(password, salt), stored)


def check_password(password):
    if not MIN_PASSWORD <= len(password) <= MAX_PASSWORD:
        raise AccountError("password_length")


def create_user(db, username, password):
    username = username.strip()
    if not USERNAME.fullmatch(username):
        raise AccountError("username_format")
    check_password(password)
    password_hash = hash_password(password)
    db.execute("BEGIN IMMEDIATE")
    if db.execute("SELECT 1 FROM users WHERE username_key=?", (username.casefold(),)).fetchone():
        raise AccountError("username_taken")
    if db.execute("SELECT COUNT(*) FROM users").fetchone()[0] >= max_users():
        raise AccountError("site_full")
    user_id = secrets.token_hex(12)
    db.execute(
        "INSERT INTO users VALUES (?, ?, ?, ?, ?)",
        (
            user_id,
            username,
            username.casefold(),
            password_hash,
            datetime.now(timezone.utc).isoformat(),
        ),
    )
    return get_user(db, user_id)


def get_user(db, user_id):
    return db.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()


def authenticate(db, username, password):
    user = db.execute(
        "SELECT * FROM users WHERE username_key=?", (username.strip().casefold(),)
    ).fetchone()
    valid = verify_password(password[:MAX_PASSWORD], user["password_hash"] if user else DUMMY_HASH)
    return user if user and valid else None


def set_password(db, username, password):
    check_password(password)
    changed = db.execute(
        "UPDATE users SET password_hash=? WHERE username_key=?",
        (hash_password(password), username.strip().casefold()),
    )
    return changed.rowcount == 1


def password_version(user):
    """Changes whenever the password does, which signs out existing sessions."""
    return hashlib.sha256(user["password_hash"].encode()).hexdigest()[:16]


def delete_user(db, user_id):
    """Erase the account and everything stored for it."""
    if not user_id:
        raise ValueError("The local owner is not an account")
    owned = "(SELECT id FROM sessions WHERE owner=?)"
    for table in ("messages", "transcripts", "reviews"):
        db.execute(f"DELETE FROM {table} WHERE session_id IN {owned}", (user_id,))
    db.execute("DELETE FROM sessions WHERE owner=?", (user_id,))
    db.execute("DELETE FROM notebooks WHERE owner=?", (user_id,))
    db.execute("DELETE FROM users WHERE id=?", (user_id,))
