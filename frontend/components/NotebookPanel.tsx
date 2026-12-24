import { useEffect, useRef, useState } from "react";
import { Highlighted, SentenceReview, sceneOf } from "./SentenceReview";
import {
  ArrowLeft,
  BookOpen,
  Download,
  Pencil,
  Plus,
  Trash2,
  Volume2,
} from "lucide-react";
import type { useLearning } from "../hooks/useLearning";
import { categories } from "../lib/mistakes";
import type { Language } from "../lib/types";
import { dueCards, needsMeaning, practiceStreak, sentenceOf, type Memory } from "../lib/learning";
import { catalog } from "../lib/catalog";

export function NotebookPanel({
  language,
  learning,
  onBack,
  onTalk,
  onPrepare,
  onSpeak,
  startReview = false,
  speechReady,
}: {
  language: Language;
  learning: ReturnType<typeof useLearning>;
  onBack: () => void;
  /** Practise these sentences in a new conversation. */
  onTalk: (cards: Memory[]) => void;
  /** Write the cue and short sentence for cards that lack them. */
  onPrepare: (cards: Memory[]) => Promise<void>;
  startReview?: boolean;
  onSpeak: (text: string) => void;
  speechReady: boolean;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [view, setView] = useState<"notes" | "history">("notes");
  const [expression, setExpression] = useState("");
  const [filter, setFilter] = useState("all");
  const [queue, setQueue] = useState<string[] | null>(null);
  const [preparing, setPreparing] = useState(false);
  const history = learning.book.practiceHistory || [];
  const all = learning.book.cards.filter((card) => card.corrected || card.sent);
  const due = dueCards(learning.book);
  const waiting = all.filter((card) => card.due <= Date.now()).length;
  const [openedHistory, setOpenedHistory] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [edited, setEdited] = useState("");
  const kinds = categories
    .map((entry) => ({ ...entry, count: all.filter((card) => card.category === entry.id).length }))
    .filter((entry) => entry.count)
    .sort((a, b) => b.count - a.count);
  const cards = all.filter((card) =>
    filter === "all" ? true
      : filter === "saved" ? card.accepted
        : filter === "mistakes" ? card.kind === "correction"
          : card.category === filter,
  );
  async function review(extra = false) {
    const chosen = extra ? dueCards(learning.book, Date.now(), Infinity).slice(0, 10) : due;
    if (!chosen.length) return;
    setQueue(chosen.map((card) => card.id));
    const missing = chosen.filter((card) => needsMeaning(card, language));
    if (!missing.length) return;
    setPreparing(true);
    // Never block the review: without a cue, the learner corrects their own sentence instead.
    await Promise.race([
      onPrepare(missing).catch(() => {}),
      new Promise((resolve) => setTimeout(resolve, 15000)),
    ]);
    setPreparing(false);
  }
  const started = useRef(false);
  useEffect(() => {
    if (!startReview || started.current) return;
    started.current = true;
    void review();
  });
  function exportNotes() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(learning.book, null, 2)], {
        type: "application/json",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "parlons-memory.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  if (queue)
    return (
      <SentenceReview
        language={language}
        cards={learning.book.cards}
        queue={queue}
        preparing={preparing}
        speechReady={speechReady}
        onSpeak={onSpeak}
        onResult={learning.review}
        onTalk={onTalk}
        onBack={() => setQueue(null)}
      />
    );
  return (
    <main className="practice-home notebook-panel">
      <button className="back-scenes" onClick={onBack}>
        <ArrowLeft size={16} />
        {t("返回首页", "Home")}
      </button>
      <div className="notebook-heading">
        <div>
          <h1>{t("我的学习", "My learning")}</h1>
        </div>
        <button
          className="end-review"
          disabled={!learning.book.cards.length}
          onClick={exportNotes}
        >
          <Download size={15} /> {t("导出", "Export")}
        </button>
      </div>
      <div className="study-stats">
        <div><strong>{new Set(history.map(r=>r.id)).size}</strong><small>{t("练习对话","Conversations")}</small></div>
        <div><strong>{history.filter((r,i)=>history.findIndex(x=>x.id===r.id)===i).reduce((n,r)=>n+r.spokenTurns,0)}</strong><small>{t("语音表达","Spoken turns")}</small></div>
        <div><strong>{practiceStreak(history)}</strong><small>{t("连续天数","Day streak")}</small></div>
      </div>
      <button className="daily-main" disabled={!waiting} onClick={() => void review(!due.length)}>
        <span>
          {due.length
            ? t(`今天复习 ${due.length} 句 · 约 ${Math.ceil(due.length / 2)} 分钟`, `Review ${due.length} today · about ${Math.ceil(due.length / 2)} min`)
            : waiting
              ? t("今天的练完了，再来几句", "Done for today. A few more?")
              : t("今天没有要复习的句子", "Nothing to review today")}
        </span>{" "}
        →
      </button>
      <small className="study-storage">{t("学习记录保存在当前浏览器。","Learning history is stored in this browser.")}</small>
      {learning.storageError && (
        <p role="alert">
          {t(
            "浏览器未能保存笔记，请导出备份。",
            "The browser could not save your notes. Export a backup.",
          )}
        </p>
      )}
      <div className="mode-switch notebook-filter">
        <button aria-pressed={view === "notes"} onClick={() => setView("notes")}>
          {t("我的句子", "My sentences")} ({all.length})
        </button>
        <button aria-pressed={view === "history"} onClick={()=>setView("history")}>{t("练习历史","History")}</button>
      </div>
      {view === "history" ? (
        <section className="notebook-cards">
          {!history.length && <p>{t("还没有练习记录。","No practice yet.")}</p>}
          {history.filter((r,i)=>history.findIndex(x=>x.id===r.id)===i).map(r=><article className="notebook-entry" key={r.id}>
            <button className="history-entry" aria-expanded={openedHistory===r.id} onClick={()=>setOpenedHistory(openedHistory===r.id?null:r.id)}><span><strong>{r.scene || catalog.find(s=>s.id===r.topic)?.[language] || r.topic}</strong><small>{r.day} · {r.turns} {t("次表达","turns")}</small></span><span>{openedHistory===r.id?"−":"+"}</span></button>
            {openedHistory===r.id && <div className="history-transcript">{r.messages.map(m=><p key={m.id} lang="fr"><small>{m.role==="user"?t("我","Me"):m.partner==="noe"?"Noé":"Camille"}</small>{m.content}</p>)}</div>}
          </article>)}
        </section>
      ) : (<>
      <form
        className="notebook-add"
        onSubmit={(event) => {
          event.preventDefault();
          if (expression.trim()) {
            learning.add(expression.trim());
            setExpression("");
          }
        }}
      >
        <input
          aria-label={t("收藏一个表达", "Save an expression")}
          maxLength={1200}
          placeholder={t(
            "短语、短句或单词…",
            "A phrase, a short sentence or a word…",
          )}
          value={expression}
          onChange={(event) => setExpression(event.target.value)}
        />
        <button disabled={!expression.trim()}>
          <Plus size={18} />
          {t("收藏", "Save")}
        </button>
      </form>
      {all.length > 0 && (
        <label className="sentence-filter">
          {t("显示", "Show")}
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="all">{t("全部", "Everything")}</option>
            <option value="mistakes">{t("错题", "My mistakes")}</option>
            <option value="saved">{t("收藏", "Saved")}</option>
            {kinds.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {t("常错：", "Mistakes: ")}{entry[language]} ({entry.count})
              </option>
            ))}
          </select>
        </label>
      )}
      {!cards.length && (
        <div className="notebook-empty">
          <BookOpen size={30} />
          <h2>
            {t("这里还没有句子。", "No sentences here yet.")}
          </h2>
          <p>
            {t(
              "对话里说错的会自动放进来，也可以自己收藏。",
              "Your mistakes land here by themselves. You can also save sentences.",
            )}
          </p>
        </div>
      )}
      <div className="notebook-cards">
        {cards.map((card) => (
          <article className="notebook-entry" key={card.id}>
            <header>
              <span>
                {card.kind === "correction" ? t("错题", "Mistake") : t("收藏", "Saved")}
                {card.kind === "correction" && card.accepted && ` · ${t("已收藏", "Saved")}`}
                {card.occurrences > 1 && ` · ${t(`错过 ${card.occurrences} 次`, `${card.occurrences} times`)}`}
                {` · ${sceneOf(card, language)}`}
              </span>
              <button
                aria-label={t("删除笔记", "Delete note")}
                onClick={() => learning.remove(card.id)}
              >
                <Trash2 size={15} />
              </button>
            </header>
              <>
                {card.wrong && <small lang="fr"><s>{card.wrong}</s></small>}
                {editing === card.id ? (
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      if (edited.trim())
                        learning.update(card.id, { corrected: edited.trim(), sentence: undefined, focus: undefined, wrong: undefined, meaning: undefined, meaningIn: undefined });
                      setEditing(null);
                    }}
                  >
                    <textarea
                      aria-label={t("编辑笔记", "Edit note")}
                      maxLength={1200}
                      value={edited}
                      onChange={(event) => setEdited(event.target.value)}
                    />
                    <button className="end-review">{t("保存", "Save")}</button>
                  </form>
                ) : (
                  <h2 lang="fr"><Highlighted text={sentenceOf(card)} focus={card.focus} /></h2>
                )}
                {card.meaning && <p>{card.meaning}</p>}
                {card.explanation !== card.meaning && <p>{card.explanation}</p>}
                <div className="notebook-actions">
                  <button
                    disabled={!speechReady}
                    onClick={() => onSpeak(sentenceOf(card))}
                  >
                    <Volume2 size={15} />
                    {t("朗读", "Listen")}
                  </button>
                  <button
                    onClick={() => {
                      setEditing(card.id);
                      setEdited(sentenceOf(card));
                    }}
                  >
                    <Pencil size={14} />
                    {t("编辑", "Edit")}
                  </button>
                  <button onClick={() => onTalk([card])}>
                    {t("在对话里用", "Use in a conversation")} →
                  </button>
                </div>
              </>
          </article>
        ))}
      </div>
      </>)}
    </main>
  );
}
