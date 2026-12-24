import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { catalog } from "../lib/catalog";
import type { HistoryItem, Language } from "../lib/types";

export function HistoryPage({
  language,
  load,
  onOpen,
  onReview,
  onDelete,
  onBack,
}: {
  language: Language;
  load: () => Promise<HistoryItem[]>;
  onOpen: (item: HistoryItem) => void;
  onReview: (item: HistoryItem) => void;
  onDelete: (item: HistoryItem) => Promise<void>;
  onBack: () => void;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [items, setItems] = useState<HistoryItem[] | null>(null);
  const [error, setError] = useState(false);
  const [confirming, setConfirming] = useState("");
  useEffect(() => {
    let active = true;
    load()
      .then((value) => active && setItems(value))
      .catch(() => active && setError(true));
    return () => {
      active = false;
    };
    // Loaded once each time the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <main className="practice-home history-page">
      <button className="back-scenes" onClick={onBack}>
        <ArrowLeft size={17} />
        {t("返回首页", "Home")}
      </button>
      <h1>{t("练习记录", "Past rehearsals")}</h1>
      {error && (
        <p role="alert">
          {t(
            "记录暂时无法载入或更新，请稍后重试。",
            "Your history could not be loaded or changed. Try again later.",
          )}
        </p>
      )}
      {!items && !error && <p role="status">{t("载入中…", "Loading…")}</p>}
      {items?.length === 0 && (
        <p>{t("还没有练习记录。", "No rehearsals yet.")}</p>
      )}
      {items?.map((item) => {
        const scene = catalog.find((entry) => entry.id === item.topic);
        const name = scene?.[language] || t("自由聊天", "Free chat");
        return (
          <article className="prep-card" key={item.id}>
            <h2>
              {item.situation && item.topic === "daily" ? item.situation : name}
            </h2>
            <small>
              {item.created_at &&
                `${new Date(item.created_at).toLocaleDateString(
                  language === "en" ? "en-GB" : "zh-CN",
                )} · `}
              {t(`说了 ${item.turns} 句`, `${item.turns} turns`)}
            </small>
            <div className="prep-buttons">
              <button className="end-review" onClick={() => onOpen(item)}>
                {t("继续", "Continue")}
              </button>
              {item.reviewed && (
                <button className="end-review" onClick={() => onReview(item)}>
                  {t("看总结", "See review")}
                </button>
              )}
              <button
                className="end-review"
                onClick={() => {
                  if (confirming !== item.id) {
                    setConfirming(item.id);
                    return;
                  }
                  onDelete(item)
                    .then(() => {
                      setError(false);
                      setItems(
                        (current) =>
                          current?.filter((entry) => entry.id !== item.id) ||
                          null,
                      );
                    })
                    .catch(() => setError(true));
                }}
              >
                {confirming === item.id
                  ? t("确定删除？", "Delete for good?")
                  : t("删除", "Delete")}
              </button>
            </div>
          </article>
        );
      })}
    </main>
  );
}
