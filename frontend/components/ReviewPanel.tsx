import { useEffect, useRef, type KeyboardEvent } from "react";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import type { Language, Review } from "../lib/types";

type Correction = Review["corrections"][number];
export function ReviewPanel({
  review,
  language,
  loading,
  error,
  speechReady,
  onSpeak,
  onSave,
  isSaved,
  onSheet,
  onRetry,
  onClose,
}: {
  review: Review | null;
  language: Language;
  loading: boolean;
  error: string;
  speechReady: boolean;
  onSpeak: (text: string) => void;
  onSave: (items: Correction[]) => void;
  isSaved: (item: Correction) => boolean;
  onSheet?: () => void;
  onRetry?: () => void;
  onClose: () => void;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);
  function keys(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.stopPropagation();
      onClose();
    }
    if (event.key !== "Tab") return;
    const items = [
      ...(panel.current?.querySelectorAll<HTMLElement>(
        "button:not(:disabled)",
      ) || []),
    ];
    const first = items[0];
    const last = items.at(-1);
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panel.current)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first?.focus();
    }
  }
  const unsaved = review?.corrections.filter((item) => !isSaved(item)) || [];
  return (
    <div
      className="review-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        className="session-review"
        aria-label={t("对话总结", "Conversation review")}
        onKeyDown={keys}
      >
        <header>
          <div>
            <span className="eyebrow">UN PAS DE PLUS</span>
            <h2>
              {t(
                "每一次开口，都值得回看。",
                "Every conversation is a step forward.",
              )}
            </h2>
          </div>
          <button onClick={onClose} aria-label={t("关闭总结", "Close review")}>
            <X size={18} />
          </button>
        </header>
        {loading && (
          <p role="status">
            {t(
              "正在回顾本轮对话中的表达…",
              "Reviewing the expressions from this conversation…",
            )}
          </p>
        )}
        {error && (
          <div role="alert">
            <p>{error}</p>
            {onRetry && (
              <button className="end-review" onClick={onRetry}>
                {t("重试", "Try again")}
              </button>
            )}
          </div>
        )}
        {review && (
          <>
            <p className="review-intro">{review.summary}</p>
            <h3>
              <Sparkles size={18} />
              {t("可以改进的表达", "Expressions to improve")}
            </h3>
            {!review.corrections.length && (
              <p>
                {t(
                  "这次没有识别出需要纠正的表达；这不代表已经验证没有任何错误。",
                  "No corrections were identified. This does not guarantee that every expression was error-free.",
                )}
              </p>
            )}
            {review.corrections.map((item, i) => (
              <article className="review-correction" key={i}>
                <div>
                  <span>{t("你说的", "You said")}</span>
                  <p lang="fr">{item.original}</p>
                </div>
                <div>
                  <span>{t("可以这样说", "Try this")}</span>
                  <p lang="fr">{item.suggestion}</p>
                </div>
                <p>{item.explanation}</p>
                <div className="prep-buttons">
                  <button
                    className="end-review"
                    disabled={!speechReady}
                    onClick={() => onSpeak(item.suggestion)}
                  >
                    <Volume2 size={15} />
                    {t("听一遍", "Listen")}
                  </button>
                  <button
                    className="end-review"
                    disabled={isSaved(item)}
                    onClick={() => onSave([item])}
                  >
                    {isSaved(item) ? (
                      <Check size={15} />
                    ) : (
                      <BookOpen size={15} />
                    )}
                    {isSaved(item) ? t("已收藏", "Saved") : t("收藏", "Save")}
                  </button>
                </div>
              </article>
            ))}
            {review.corrections.length > 1 && (
              <button
                className="primary-action"
                disabled={!unsaved.length}
                onClick={() => onSave(unsaved)}
              >
                {unsaved.length
                  ? t("全部收进笔记本", "Save all to notebook")
                  : t("已全部收藏", "All saved")}
              </button>
            )}
            <h3>
              <CheckCircle2 size={18} />
              {t("你做得好的地方", "What you did well")}
            </h3>
            {!review.strengths.length && (
              <p>
                {t(
                  "目前还没有足够证据给出具体优点，继续练习会让反馈更有依据。",
                  "There is not enough evidence for specific strengths yet.",
                )}
              </p>
            )}
            {review.strengths.map((item, i) => (
              <article className="review-strength" key={i}>
                <blockquote lang="fr">{item.quote}</blockquote>
                <p>{item.reason}</p>
              </article>
            ))}
            {onSheet && (
              <button className="primary-action" onClick={onSheet}>
                {t("带上出门小抄", "Take the cheat sheet")} →
              </button>
            )}
          </>
        )}
        <small>
          {t(
            "总结依据文字与转写内容，可能有遗漏，不包含发音评分。",
            "Based on text and transcripts; may miss issues and does not assess pronunciation.",
          )}
        </small>
      </section>
    </div>
  );
}
