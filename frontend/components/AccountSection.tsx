import { useEffect, useState } from "react";
import type { Account, Language } from "../lib/types";
import { clearOffline } from "../lib/offline";
import { accountId } from "../lib/scope";

/** Only shown on a shared site; local development has no accounts. */
export function AccountSection({
  language,
  load,
  onDelete,
  describeError,
}: {
  language: Language;
  load: () => Promise<Account>;
  onDelete: (password: string) => Promise<unknown>;
  describeError: (message: string) => string;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [account, setAccount] = useState<Account | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    load()
      .then((value) => active && setAccount(value))
      .catch(() => {});
    return () => {
      active = false;
    };
    // Loaded once each time settings open.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  async function remove() {
    setBusy(true);
    setError("");
    const suffix = `:${accountId()}`; // The reply clears the account cookie.
    try {
      await onDelete(password);
      for (const key of Object.keys(localStorage))
        if (suffix.length > 1 && key.endsWith(suffix))
          localStorage.removeItem(key);
      await clearOffline();
      window.location.assign("/auth/login");
    } catch (reason) {
      setError(
        describeError(reason instanceof Error ? reason.message : "") ||
          t("删除失败，请重试。", "Deletion failed. Try again."),
      );
      setBusy(false);
    }
  }
  return (
    <>
      <h3>{t("账号", "Account")}</h3>
      {account?.username && (
        <p>
          <strong>{account.username}</strong>
          {account.usage &&
            ` · ${t("今天已用", "Used today:")} ${account.usage.used} / ${account.usage.limit}`}
        </p>
      )}
      <form
        method="post"
        action="/auth/logout"
        onSubmit={() => void clearOffline()}
      >
        <button className="end-review">{t("退出登录", "Log out")}</button>
      </form>
      <details className="delete-account">
        <summary>{t("删除账号", "Delete account")}</summary>
        <p>
          {t(
            "会永久删除你的对话、总结和笔记，无法恢复。",
            "This permanently deletes your conversations, reviews and notes.",
          )}
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (password && !busy) void remove();
          }}
        >
          <input
            type="password"
            autoComplete="current-password"
            aria-label={t("输入密码确认", "Password to confirm")}
            placeholder={t("输入密码确认", "Password to confirm")}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button className="end-review" disabled={!password || busy}>
            {t("永久删除", "Delete for good")}
          </button>
        </form>
        {error && <p role="alert">{error}</p>}
      </details>
    </>
  );
}
