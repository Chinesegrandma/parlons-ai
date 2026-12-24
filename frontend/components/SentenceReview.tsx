import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Volume2 } from "lucide-react";
import { catalog } from "../lib/catalog";
import { sentenceOf, type Memory } from "../lib/learning";
import type { Language } from "../lib/types";

export function Highlighted({ text, focus }: { text: string; focus?: string }) {
  const at = focus && focus !== text ? text.indexOf(focus) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark>{focus}</mark>
      {text.slice(at + focus!.length)}
    </>
  );
}
export const sceneOf = (card: Memory, language: Language) =>
  catalog.find((item) => item.id === card.topic)?.[language] || card.scene;

/** Meaning first, answer aloud, then check: recalling is what makes it stick, not rereading. */
export function SentenceReview({
  language,
  cards,
  queue: initial,
  preparing,
  speechReady,
  onSpeak,
  onResult,
  onTalk,
  onBack,
}: {
  language: Language;
  /** The whole notebook, so cues that arrive late still appear. */
  cards: Memory[];
  queue: string[];
  preparing: boolean;
  speechReady: boolean;
  onSpeak: (text: string) => void;
  onResult: (id: string, remembered: boolean) => void;
  onTalk: (cards: Memory[]) => void;
  onBack: () => void;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [queue, setQueue] = useState(initial);
  const [shown, setShown] = useState(false);
  const [missed, setMissed] = useState<string[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const card = cards.find((item) => item.id === queue[0]);
  const total = initial.length;
  const done = total - new Set(queue).size;
  useEffect(() => {
    if (queue.length && !card) setQueue((old) => old.slice(1)); // Deleted meanwhile.
  }, [queue, card]);
  useEffect(() => heading.current?.focus({ preventScroll: true }), [queue, shown]);
  function answer(remembered: boolean) {
    if (!card) return;
    onResult(card.id, remembered);
    if (!remembered) setMissed((old) => [...new Set([...old, card.id])]);
    // A missed card returns at the end of today's round.
    setQueue((old) => (remembered ? old.slice(1) : [...old.slice(1), card.id]));
    setShown(false);
  }
  const back = (
    <button className="back-scenes" onClick={onBack}>
      <ArrowLeft size={16} />
      {t("我的句子", "My sentences")}
    </button>
  );
  if (preparing)
    return (
      <main className="practice-home notebook-panel">
        {back}
        <p role="status">{t("正在准备今天的句子…", "Preparing today’s sentences…")}</p>
      </main>
    );
  if (!card) {
    const order = [...missed, ...initial.filter((id) => !missed.includes(id))];
    const practised = order.flatMap((id) => cards.find((item) => item.id === id) || []);
    return (
      <main className="practice-home notebook-panel">
        {back}
        <section className="home-card sentence-review">
          <h1 ref={heading} tabIndex={-1}>{t("今天的复习完成了", "Done for today")}</h1>
          <p>
            {t(
              `练了 ${total} 句，${total - missed.length} 句一次就说出来了。接着在对话里用一次，记得更牢。`,
              `${total} sentences, ${total - missed.length} recalled first time. Now use them in a conversation.`,
            )}
          </p>
          <ul className="sentence-list">
            {practised.slice(0, 3).map((item) => (
              <li key={item.id} lang="fr">{sentenceOf(item)}</li>
            ))}
          </ul>
          <button className="primary-action" disabled={!practised.length} onClick={() => onTalk(practised.slice(0, 3))}>
            {t("用这几句聊一聊", "Use them in a conversation")} →
          </button>
          <button className="text-button" onClick={onBack}>{t("今天先到这里", "That’s it for today")}</button>
        </section>
      </main>
    );
  }
  const sentence = sentenceOf(card);
  const cue = card.meaning ? (
    <h1 ref={heading} tabIndex={-1}>{card.meaning}</h1>
  ) : card.wrong ? (
    <>
      <p>{t("你当时是这样说的，正确的该怎么说？", "You said this. What is the correct version?")}</p>
      <h1 ref={heading} tabIndex={-1} lang="fr">
        {card.focus ? sentence.replace(card.focus, card.wrong) : card.sent}
      </h1>
    </>
  ) : (
    <>
      <p>{t("想起你收藏的这一句：", "Recall the sentence you saved:")}</p>
      <h1 ref={heading} tabIndex={-1} lang="fr">{sentence.split(/\s+/).slice(0, 2).join(" ")} …</h1>
    </>
  );
  return (
    <main className="practice-home notebook-panel">
      {back}
      <section className="home-card sentence-review" aria-label={t("复习句子", "Review a sentence")}>
        <small>
          {done + 1} / {total} · {sceneOf(card, language)}
        </small>
        {!shown ? (
          <>
            {cue}
            <p>{t("先用法语大声说出来，再看答案。", "Say it aloud in French, then check.")}</p>
            <button className="primary-action" onClick={() => setShown(true)}>
              {t("说好了，看答案", "Show the answer")}
            </button>
          </>
        ) : (
          <>
            {card.meaning && <p>{card.meaning}</p>}
            <h1 ref={heading} tabIndex={-1} lang="fr"><Highlighted text={sentence} focus={card.focus} /></h1>
            <button className="text-button" disabled={!speechReady} onClick={() => onSpeak(sentence)}>
              <Volume2 size={16} /> {t("听一遍，跟着说", "Listen and repeat")}
            </button>
            {card.wrong && (
              <p>
                {t("你当时说的：", "You said: ")}
                <span lang="fr">{card.wrong}</span>
              </p>
            )}
            {card.explanation !== card.meaning && <p>{card.explanation}</p>}
            <div className="prep-buttons">
              <button className="end-review" onClick={() => answer(false)}>{t("没说出来", "Not yet")}</button>
              <button className="primary-action" onClick={() => answer(true)}>{t("说对了", "I said it")}</button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
