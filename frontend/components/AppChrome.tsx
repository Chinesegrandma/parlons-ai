import { useState } from "react";
import { AudioLines, Settings2, X, BookOpen, WifiOff } from "lucide-react";
import { InstallApp } from "./InstallApp";
import { PAUSES } from "../hooks/useLearning";
import type { Language, PracticeOptions, Voice } from "../lib/types";
const translate = (language: Language) => (zh: string, en: string) =>
  language === "en" ? en : zh;
export function StudioHeader({
  language,
  status,
  offline,
  settings,
  onHome,
  onSettings,
  onNotebook,
}: {
  language: Language;
  status: string;
  offline: boolean;
  privateSite: boolean;
  settings: boolean;
  onHome: () => void;
  onSettings: () => void;
  onNotebook?: () => void;
}) {
  const t = translate(language);
  const [dismissedStatus, setDismissedStatus] = useState<string | null>(null);
  return (
    <header className="app-header">
      <button
        className="app-brand"
        onClick={onHome}
        aria-label={t("返回首页", "Home")}
      >
        <span>
          <AudioLines size={23} />
        </span>
        parlons<span className="brand-period">.</span>
      </button>
      <div className="app-header-actions">
        {status !== t("真实练习", "Live practice") && (!offline || dismissedStatus !== status) && (
          <div className={`connection-pill ${offline ? "unavailable" : ""}`}>
            <span role="status">
              {offline ? (
                <WifiOff size={15} aria-hidden="true" />
              ) : (
                <span aria-hidden="true">●</span>
              )}
              {status}
            </span>
            {offline && (
              <button
                aria-label={t("关闭状态提示", "Dismiss status notice")}
                onClick={() => setDismissedStatus(status)}
              >
                <X size={15} />
              </button>
            )}
          </div>
        )}
        {onNotebook && (
          <button aria-label={t("笔记本", "Notebook")} onClick={onNotebook}>
            <BookOpen size={19} />
          </button>
        )}
        <button
          aria-label={t("设置", "Settings")}
          aria-expanded={settings}
          onClick={onSettings}
        >
          <Settings2 size={20} />
        </button>
      </div>
    </header>
  );
}
export function PracticeSettings({
  language,
  autoplay,
  slow,
  onLanguage,
  onAutoplay,
  onSlow,
  onClose,
  options,
  onOptions,
  voices = [],
  voice = "default",
  onVoice,
  privateSite = false,
  pauseMs,
  onPauseMs,
}: {
  pauseMs?: number;
  onPauseMs?: (value: number) => void;
  privateSite?: boolean;
  language: Language;
  autoplay: boolean;
  slow: boolean;
  onLanguage: (language: Language) => void;
  onAutoplay: (value: boolean) => void;
  onSlow: (value: boolean) => void;
  onClose: () => void;
  options?: PracticeOptions;
  onOptions?: (value: PracticeOptions) => void;
  voices?: Voice[];
  voice?: string;
  onVoice?: (value: string) => void;
}) {
  const t = translate(language);
  return (
    <section className="app-settings" aria-label={t("设置", "Settings")}>
      <header>
        <h2>{t("设置", "Settings")}</h2>
        <button onClick={onClose} aria-label={t("关闭设置", "Close settings")}>
          <X size={18} />
        </button>
      </header>
      <label>
        {t("语言", "Language")}
        <select
          aria-label={t("语言", "Language")}
          value={language}
          onChange={(event) => onLanguage(event.target.value as Language)}
        >
          <option value="zh">中文</option>
          <option value="en">English</option>
        </select>
      </label>
      <h3>{t("练习偏好", "Practice preferences")}</h3>
      {options && onOptions && (
        <>
          <label>
            {t("练习级别", "Practice level")}
            <select
              aria-label={t("练习级别", "Practice level")}
              value={options.level}
              onChange={(event) =>
                onOptions({
                  ...options,
                  level: event.target.value as PracticeOptions["level"],
                })
              }
            >
              <option value="A1-A2">A1–A2 · {t("刚起步", "Starting out")}</option>
              <option value="B1-B2">B1–B2 · {t("能交流", "Getting by")}</option>
              <option value="C1">C1 · {t("挺流利", "Fluent")}</option>
            </select>
          </label>
          <p className="setting-note">
            {t(
              "水平会改变 AI 说话的难度、准备页、总结和默认语速；你手动改过的语速和停顿会保留。",
              "Your level changes how the AI speaks, the preparation, the review and the default pace. A pace you set yourself is kept.",
            )}
          </p>
          <label>
            {t("练习重点", "Practice focus")}
            <select
              value={options.focus}
              onChange={(event) =>
                onOptions({
                  ...options,
                  focus: event.target.value as PracticeOptions["focus"],
                })
              }
            >
              <option value="natural">
                {t("自然表达", "Natural expressions")}
              </option>
              <option value="fluency">{t("流畅交流", "Fluency")}</option>
              <option value="grammar">{t("语法", "Grammar")}</option>
            </select>
          </label>
          <label>
            {t("对话风格", "Partner style")}
            <select
              value={options.persona}
              onChange={(event) =>
                onOptions({
                  ...options,
                  persona: event.target.value as PracticeOptions["persona"],
                })
              }
            >
              <option value="patient">{t("耐心引导", "Patient")}</option>
              <option value="realistic">{t("日常交流", "Realistic")}</option>
              <option value="challenging">
                {t("适度挑战", "Challenging")}
              </option>
            </select>
          </label>
        </>
      )}
      {pauseMs && onPauseMs && (
        <label>
          {t("连续对话：停多久算说完", "Conversation: pause before sending")}
          <select
            value={pauseMs}
            onChange={(event) => onPauseMs(Number(event.target.value))}
          >
            {PAUSES.map((value, index) => (
              <option key={value} value={value}>
                {[
                  t("快", "Fast"),
                  t("从容", "Relaxed"),
                  t("慢慢想", "Take your time"),
                ][index]}{" "}
                {value / 1000} {t("秒", "s")}
              </option>
            ))}
          </select>
        </label>
      )}
      <details className="advanced-preferences"><summary>{t("语音设置", "Voice settings")}</summary>
      {onVoice && (
        <label>
          {t("声音", "Voice")}
          <select
            aria-label={t("声音", "Voice")}
            value={voices.some((item) => item.id === voice) ? voice : "default"}
            disabled={voices.length < 2}
            onChange={(event) => onVoice(event.target.value)}
          >
            {(voices.length
              ? voices
              : [{ id: "default", name: "Default" }]
            ).map((item) => (
              <option key={item.id} value={item.id}>
                {item.id === "default"
                  ? "Camille"
                  : item.id === "warm"
                    ? t("温暖", "Warm")
                    : item.id === "clear"
                      ? t("清晰", "Clear")
                      : item.name}
              </option>
            ))}
          </select>
        </label>
      )}

      <label>
        <span>
          {t(
            "逐句模式自动朗读（包括开场）",
            "Autoplay in guided mode (including the opening)",
          )}
        </span>
        <input
          type="checkbox"
          aria-label="Autoplay replies"
          checked={autoplay}
          onChange={(event) => onAutoplay(event.target.checked)}
        />
      </label>
      <label>
        <span>{t("慢速朗读 0.8×", "Slow playback 0.8×")}</span>
        <input
          type="checkbox"
          aria-label="Slow playback (0.8×)"
          checked={slow}
          onChange={(event) => onSlow(event.target.checked)}
        />
      </label>
      </details>
      <InstallApp language={language} />
      {privateSite && <form method="post" action="/auth/logout"><button className="text-button">{t("退出登录", "Log out")}</button></form>}
    </section>
  );
}
