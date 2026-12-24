import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Download } from "lucide-react";
import {
  hasOfflineAudio,
  saveOfflineAudio,
  saveOfflineSheet,
} from "../lib/offline";
import { meaning, phrasesAtHand, survival, type Sheet } from "../lib/prep";
import { ApiError } from "../lib/api";
import type { Language, Phrase, PracticeOptions } from "../lib/types";
import { PhraseList } from "./PhraseList";

/** Large, glanceable text for the queue outside the counter. */
export function CheatSheet({
  language,
  level = "B1-B2",
  sheet,
  mine,
  speechReady,
  onSpeak,
  fetchAudio,
  onBack,
  onDebrief,
}: {
  language: Language;
  level?: PracticeOptions["level"];
  sheet: Sheet;
  /** Sentences the learner saved while practising this scene. */
  mine: Phrase[];
  speechReady: boolean;
  onSpeak: (text: string) => void;
  fetchAudio: (text: string, signal: AbortSignal) => Promise<Blob>;
  onBack: () => void;
  onDebrief: () => void;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  const rescue = survival.map((line) => ({
    fr: line[0],
    meaning: meaning(line, language),
  }));
  const sections = [
    { heading: t("我要说的", "What I say"), lines: phrasesAtHand(sheet, level) },
    { heading: t("我收藏的", "Sentences I saved"), lines: mine },
    { heading: t("他们可能会问", "What they may ask"), lines: sheet.questions },
    { heading: t("没听懂时", "If I don’t understand"), lines: rescue },
  ].filter((section) => section.lines.length);

  const texts = [
    ...new Set(sections.flatMap((part) => part.lines.map((line) => line.fr))),
  ];
  function save() {
    try {
      saveOfflineSheet({
        title: sheet.title,
        savedAt: Date.now(),
        sections,
        bring: { heading: t("带上", "Bring"), items: sheet.bring },
      });
      setSaved(true);
      setStatus(
        t(
          "已存到这台手机。没网时打开本站就能看。",
          "Saved on this device. Open this site offline to read it.",
        ),
      );
    } catch {
      setStatus(
        t(
          "浏览器不允许保存，请截图备用。",
          "This browser could not save it. Take a screenshot instead.",
        ),
      );
    }
  }
  async function saveAudio() {
    setSaving(true);
    const abort = new AbortController();
    controller.current = abort;
    let stored = 0;
    let waits = 0;
    for (
      let index = 0;
      index < texts.length && !abort.signal.aborted;
      index++
    ) {
      setStatus(
        t(
          `正在下载发音 ${index + 1}/${texts.length}…`,
          `Downloading audio ${index + 1}/${texts.length}…`,
        ),
      );
      try {
        if (!(await hasOfflineAudio(texts[index])))
          await saveOfflineAudio(
            texts[index],
            await fetchAudio(texts[index], abort.signal),
          );
        stored++;
      } catch (error) {
        // The per-minute allowance refills; the daily one does not, so wait only briefly.
        if (!(error instanceof ApiError) || error.status !== 429 || waits >= 3)
          break;
        waits++;
        index--;
        setStatus(
          t(
            "请求太快了，等一会儿自动继续…",
            "Pausing briefly to respect the request limit…",
          ),
        );
        await new Promise((resolve) => setTimeout(resolve, 21000));
      }
    }
    if (abort.signal.aborted) return;
    setStatus(
      stored === texts.length
        ? t(
            "发音也存好了，没网也能听。",
            "Audio saved too. It plays without a connection.",
          )
        : t(
            `发音下载了 ${stored}/${texts.length} 句，可以稍后再试。`,
            `Audio downloaded for ${stored} of ${texts.length}. Try again later.`,
          ),
    );
    setSaving(false);
  }
  return (
    <main className="practice-home cheat-sheet">
      <button className="back-scenes" onClick={onBack}>
        <ArrowLeft size={17} />
        {t("返回", "Back")}
      </button>
      <span className="eyebrow">DANS LA POCHE</span>
      <h1>{sheet.title}</h1>
      <div className="prep-buttons">
        <button className="primary-action" disabled={saving} onClick={save}>
          <Download size={17} />
          {t("存到手机，没网也能看", "Save for offline use")}
        </button>
        {saved && speechReady && typeof caches !== "undefined" && (
          <button
            className="end-review"
            disabled={saving}
            onClick={() => void saveAudio()}
          >
            {t(
              `把发音也存下来（${texts.length} 句，会用语音额度）`,
              `Save audio too (${texts.length} lines, uses speech credits)`,
            )}
          </button>
        )}
      </div>
      {status && <p role="status">{status}</p>}
      {sheet.bring.length > 0 && (
        <section className="prep-card">
          <h2>{t("带上", "Bring")}</h2>
          <ul className="prep-bring">
            {sheet.bring.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      {sections.map((section) => (
        <section className="prep-card" key={section.heading}>
          <h2>{section.heading}</h2>
          <PhraseList
            language={language}
            lines={section.lines}
            speechReady={speechReady}
            onSpeak={onSpeak}
          />
        </section>
      ))}
      <button className="end-review sheet-debrief" onClick={onDebrief}>
        {t("办完回来了？复盘一下", "Back already? Debrief")} →
      </button>
    </main>
  );
}
