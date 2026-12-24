import { useState } from "react";
import { Check, Flag, LifeBuoy, NotebookText, X } from "lucide-react";
import { meaning, survival, type Sheet } from "../lib/prep";
import type { Language, Phrase } from "../lib/types";
import { PhraseList } from "./PhraseList";

type Tab = "goals" | "phrases" | "rescue";

/** Help that stays one tap away during a rehearsal, without leaving the scene. */
export function SceneAids({
  language,
  sheet,
  stuck,
  hasDraft,
  disabled,
  speechReady,
  onSpeak,
  onSave,
  isSaved,
  onUse,
  onHelp,
  onOpenRescue,
  describeError,
}: {
  language: Language;
  sheet: Sheet | null;
  /** The learner has been silent for a while. */
  stuck: boolean;
  hasDraft: boolean;
  disabled: boolean;
  speechReady: boolean;
  onSpeak: (text: string, fixed: boolean) => void;
  onSave: (line: Phrase) => void;
  isSaved: (text: string) => boolean;
  onUse: (text: string) => void;
  onHelp: (wanted: string) => Promise<Phrase[]>;
  onOpenRescue: () => void;
  describeError: (message: string) => string;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [tab, setTab] = useState<Tab | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [wanted, setWanted] = useState("");
  const [results, setResults] = useState<Phrase[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const goals = sheet?.goals || [];
  const toggle = (value: Tab) => {
    if (value === "rescue" && tab !== "rescue") onOpenRescue();
    setTab(tab === value ? null : value);
  };
  async function ask(text: string) {
    setLoading(true);
    setError("");
    setResults([]);
    try {
      setResults(await onHelp(text));
    } catch (reason) {
      setError(
        describeError(reason instanceof Error ? reason.message : "") ||
          t("暂时帮不上忙，请重试。", "Help is unavailable. Try again."),
      );
    } finally {
      setLoading(false);
    }
  }
  const use = (line: Phrase) => (
    <button
      type="button"
      className="use-phrase"
      disabled={hasDraft || disabled}
      title={
        hasDraft
          ? t("先发送或清空草稿", "Send or clear your draft first")
          : undefined
      }
      onClick={() => {
        onUse(line.fr);
        setTab(null);
      }}
    >
      {t("用这句", "Use")}
    </button>
  );
  const list = (lines: Phrase[], fixed: boolean, save = false) => (
    <PhraseList
      language={language}
      lines={lines}
      speechReady={speechReady}
      onSpeak={(text) => onSpeak(text, fixed)}
      onSave={save ? onSave : undefined}
      isSaved={isSaved}
      action={use}
    />
  );
  return (
    <div className="scene-aids">
      {stuck && tab !== "rescue" && (
        <p className="stuck-hint" role="status">
          {t(
            "慢慢想，我还在听。想不起来就点「救我一下」。",
            "Take your time, I’m still listening. Stuck? Tap “Help me say it”.",
          )}
        </p>
      )}
      <div className="scene-aid-tabs">
        {goals.length > 0 && (
          <button
            aria-expanded={tab === "goals"}
            onClick={() => toggle("goals")}
          >
            <Flag size={15} />
            {t("任务", "Goals")} {done.length}/{goals.length}
          </button>
        )}
        {Boolean(sheet?.phrases.length) && (
          <button
            aria-expanded={tab === "phrases"}
            onClick={() => toggle("phrases")}
          >
            <NotebookText size={15} />
            {t("常用句", "Phrases")}
          </button>
        )}
        <button
          className="rescue-button"
          aria-expanded={tab === "rescue"}
          onClick={() => toggle("rescue")}
        >
          <LifeBuoy size={15} />
          {t("救我一下", "Help me say it")}
        </button>
      </div>
      {tab && (
        <section
          className="scene-aid-panel"
          aria-label={
            tab === "goals"
              ? t("任务", "Goals")
              : tab === "phrases"
                ? t("常用句", "Phrases")
                : t("救我一下", "Help me say it")
          }
        >
          <button
            className="close-aid"
            aria-label={t("收起", "Close")}
            onClick={() => setTab(null)}
          >
            <X size={17} />
          </button>
          {tab === "goals" && (
            <>
              <ol className="aid-goals">
                {goals.map((goal, index) => (
                  <li key={goal}>
                    <button
                      aria-pressed={done.includes(index)}
                      onClick={() =>
                        setDone((current) =>
                          current.includes(index)
                            ? current.filter((value) => value !== index)
                            : [...current, index],
                        )
                      }
                    >
                      <span>
                        {done.includes(index) ? <Check size={15} /> : index + 1}
                      </span>
                      {goal}
                    </button>
                  </li>
                ))}
              </ol>
              <small>
                {t(
                  "办成了就自己勾上，这不是 AI 评分。",
                  "Tick them yourself; this is not an AI score.",
                )}
              </small>
            </>
          )}
          {tab === "phrases" && sheet && list(sheet.phrases, !sheet.situation)}
          {tab === "rescue" && (
            <>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  if (wanted.trim()) void ask(wanted.trim());
                }}
              >
                <label>
                  {t(
                    "我想说（中文就行）",
                    "I want to say (in your own language)",
                  )}
                  <input
                    maxLength={500}
                    value={wanted}
                    onChange={(event) => setWanted(event.target.value)}
                    placeholder={t(
                      "例如：能不能下周再交？",
                      "e.g. Can I hand it in next week?",
                    )}
                  />
                </label>
                <div className="prep-buttons">
                  <button
                    className="primary-action"
                    disabled={loading || !wanted.trim()}
                  >
                    {t("告诉我怎么说", "Tell me how")}
                  </button>
                  <button
                    type="button"
                    className="end-review"
                    disabled={loading}
                    onClick={() => void ask("")}
                  >
                    {t("不知道说什么", "I don’t know what to say")}
                  </button>
                </div>
              </form>
              {loading && <p role="status">{t("正在想…", "Thinking…")}</p>}
              {error && <p role="alert">{error}</p>}
              {results.length > 0 && list(results, false, true)}
              <h3>{t("万能句", "Always useful")}</h3>
              {list(
                survival.map((line) => ({
                  fr: line[0],
                  meaning: meaning(line, language),
                })),
                true,
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}
