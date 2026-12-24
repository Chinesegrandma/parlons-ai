"""Site-owner tool: list accounts, reset a forgotten password, or erase an account.

Run from the repository root with the backend's Python, for example:
    backend/.venv/bin/python scripts/manage_users.py list
    backend/.venv/bin/python scripts/manage_users.py reset lin
    backend/.venv/bin/python scripts/manage_users.py delete lin
"""

import argparse
import getpass
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend"))

from app import accounts, main  # noqa: E402


def run():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("action", choices=["list", "reset", "delete"])
    parser.add_argument("username", nargs="?")
    args = parser.parse_args()
    if args.action != "list" and not args.username:
        parser.error("a username is required")
    main.init_db()
    with main.connect() as db:
        if args.action == "list":
            for user in db.execute("SELECT username, created_at FROM users ORDER BY created_at"):
                print(f"{user['username']}\t{user['created_at'][:10]}")
            return
        user = db.execute(
            "SELECT * FROM users WHERE username_key=?", (args.username.casefold(),)
        ).fetchone()
        if not user:
            sys.exit("No such account")
        if args.action == "reset":
            try:
                accounts.set_password(db, args.username, getpass.getpass("New password: "))
            except accounts.AccountError:
                sys.exit("Use 8–128 characters")
            print("Password changed; the account is signed out everywhere.")
        elif (
            input(f"Erase {user['username']} and all their data? Type the name: ")
            == (user["username"])
        ):
            accounts.delete_user(db, user["id"])
            print("Account erased.")
        else:
            print("Nothing was changed.")


if __name__ == "__main__":
    run()
