import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Download } from "lucide-react";
import {
  hasOfflineAudio,
  saveOfflineAudio,
  saveOfflineSheet,
} from "../lib/offline";
import { meaning, survival, type Sheet } from "../lib/prep";
import type { Language, Phrase } from "../lib/types";
import { PhraseList } from "./PhraseList";

/** Large, glanceable text for the queue outside the counter. */
export function CheatSheet({
  language,
  sheet,
  mine,
  speechReady,
  onSpeak,
  fetchAudio,
  onBack,
  onDebrief,
}: {
  language: Language;
  sheet: Sheet;
  /** Sentences the learner saved while practising this scene. */
  mine: Phrase[];
  speechReady: boolean;
  onSpeak: (text: string) => void;
  /** reusable is false for the learner's own sentences, which stay private. */
  fetchAudio: (
    text: string,
    signal: AbortSignal,
    reusable: boolean,
  ) => Promise<Blob>;
  onBack: () => void;
  onDebrief: () => void;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  const rescue = survival.map((line) => ({
    fr: line[0],
    meaning: meaning(line, language),
  }));
  const sections = [
    { heading: t("我要说的", "What I say"), lines: sheet.phrases },
    { heading: t("我收藏的", "Sentences I saved"), lines: mine },
    { heading: t("他们可能会问", "What they may ask"), lines: sheet.questions },
    { heading: t("没听懂时", "If I don’t understand"), lines: rescue },
  ].filter((section) => section.lines.length);

  async function save() {
    setSaving(true);
    try {
      saveOfflineSheet({
        title: sheet.title,
        savedAt: Date.now(),
        sections,
        bring: { heading: t("带上", "Bring"), items: sheet.bring },
      });
    } catch {
      setStatus(
        t(
          "浏览器不允许保存，请截图备用。",
          "This browser could not save it. Take a screenshot instead.",
        ),
      );
      setSaving(false);
      return;
    }
    const abort = new AbortController();
    controller.current = abort;
    // Only the app's own phrases may be cached on the server for everyone.
    const fixed = new Set(
      [
        ...(sheet.situation ? [] : [...sheet.phrases, ...sheet.questions]),
        ...rescue,
      ].map((line) => line.fr),
    );
    const texts = [
      ...new Set(sections.flatMap((part) => part.lines.map((line) => line.fr))),
    ];
    let stored = 0;
    if (speechReady && typeof caches !== "undefined")
      for (const text of texts) {
        setStatus(
          t(
            `文字已存好，正在下载发音 ${stored + 1}/${texts.length}…`,
            `Text saved. Downloading audio ${stored + 1}/${texts.length}…`,
          ),
        );
        try {
          if (!(await hasOfflineAudio(text)))
            await saveOfflineAudio(
              text,
              await fetchAudio(text, abort.signal, fixed.has(text)),
            );
          stored++;
        } catch {
          break; // Quota or connection: keep what we have and say so below.
        }
        if (abort.signal.aborted) return;
      }
    if (abort.signal.aborted) return;
    setStatus(
      stored === texts.length
        ? t(
            "已存到这台手机。没网时打开本站就能看和听。",
            "Saved on this device. Open this site offline to read and listen.",
          )
        : t(
            `文字已存到这台手机；发音只下载了 ${stored}/${texts.length} 句。`,
            `Text saved on this device; audio downloaded for ${stored} of ${texts.length}.`,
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
        <button
          className="primary-action"
          disabled={saving}
          onClick={() => void save()}
        >
          <Download size={17} />
          {t("存到手机，没网也能看", "Save for offline use")}
        </button>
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
