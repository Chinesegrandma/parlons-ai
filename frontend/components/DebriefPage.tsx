import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Debrief, Language, Outcome, Phrase } from "../lib/types";
import { PhraseList } from "./PhraseList";

/** After the real conversation: turn what went wrong into the next rehearsal. */
export function DebriefPage({
  language,
  title,
  speechReady,
  onSubmit,
  onSpeak,
  onSave,
  isSaved,
  onPractice,
  onBack,
  describeError,
}: {
  language: Language;
  title: string;
  speechReady: boolean;
  onSubmit: (outcome: Outcome, notes: string) => Promise<Debrief>;
  onSpeak: (text: string) => void;
  onSave: (line: Phrase) => void;
  isSaved: (text: string) => boolean;
  onPractice: (result: Debrief) => void;
  onBack: () => void;
  describeError: (message: string) => string;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [outcome, setOutcome] = useState<Outcome>("partly");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Debrief | null>(null);
  const outcomes: [Outcome, string][] = [
    ["done", t("办成了", "It worked")],
    ["partly", t("办了一半", "Partly")],
    ["stuck", t("卡住了", "I got stuck")],
  ];
  return (
    <main className="practice-home debrief-page">
      <button className="back-scenes" onClick={onBack}>
        <ArrowLeft size={17} />
        {t("返回首页", "Home")}
      </button>
      <span className="eyebrow">DE RETOUR</span>
      <h1>{t("回来了，聊聊刚才？", "Back? How did it go?")}</h1>
      <p>{title}</p>
      <form
        className="prep-card"
        onSubmit={(event) => {
          event.preventDefault();
          if (!notes.trim() || loading) return;
          setLoading(true);
          setError("");
          setResult(null);
          onSubmit(outcome, notes.trim())
            .then(setResult)
            .catch((reason: unknown) =>
              setError(
                describeError(reason instanceof Error ? reason.message : "") ||
                  t("复盘失败，请重试。", "Debrief failed. Try again."),
              ),
            )
            .finally(() => setLoading(false));
        }}
      >
        <div
          className="mode-switch"
          role="group"
          aria-label={t("结果", "Outcome")}
        >
          {outcomes.map(([id, text]) => (
            <button
              type="button"
              key={id}
              aria-pressed={outcome === id}
              onClick={() => setOutcome(id)}
            >
              {text}
            </button>
          ))}
        </div>
        <label>
          {t(
            "哪句没听懂，或者当时没说出来？",
            "What did you miss, or fail to say?",
          )}
          <textarea
            rows={4}
            maxLength={1000}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder={t(
              "听到什么写什么，拼错也没关系。例如：她说了什么“attestation”，我就只会点头了。",
              "Write what you heard, even misspelled. e.g. She said something like “attestation” and I just nodded.",
            )}
          />
        </label>
        <button className="primary-action" disabled={loading || !notes.trim()}>
          {loading
            ? t("正在复盘…", "Working on it…")
            : t("帮我复盘", "Debrief me")}
        </button>
      </form>
      {error && (
        <p className="prep-card" role="alert">
          {error}
        </p>
      )}
      {result && (
        <section className="prep-card" aria-live="polite">
          <h2>{t("对方大概的意思", "What they probably meant")}</h2>
          <p>{result.explanation}</p>
          <small>
            {t(
              "这是根据你的描述推测的，不是官方答复。",
              "A guess based on your notes, not an official answer.",
            )}
          </small>
          <h2>{t("下次可以这样说", "Next time, say")}</h2>
          <PhraseList
            language={language}
            lines={result.phrases}
            speechReady={speechReady}
            onSpeak={onSpeak}
            onSave={onSave}
            isSaved={isSaved}
          />
          <button className="primary-action" onClick={() => onPractice(result)}>
            {t("就练这个", "Rehearse exactly this")}
            <ArrowRight size={18} />
          </button>
        </section>
      )}
    </main>
  );
}
