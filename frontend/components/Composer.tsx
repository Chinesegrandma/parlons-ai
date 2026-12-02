import { useLayoutEffect, useRef } from "react";
import { ArrowUp, Mic, Square, X, LoaderCircle } from "lucide-react";
import type { Transcript, Language } from "../lib/types";
export function Composer({
  language = "zh",
  hideMicrophone = false,
  input,
  liveText = "",
  transcribing = false,
  transcript,
  disabled,
  listening,
  sttReady,
  error,
  onChange,
  onRecord,
  onSend,
  onDiscard,
  demo = false,
}: {
  language?: Language;
  hideMicrophone?: boolean;
  input: string;
  liveText?: string;
  transcribing?: boolean;
  transcript: Transcript | null;
  disabled: boolean;
  listening: boolean;
  sttReady: boolean;
  error: string;
  onChange: (text: string) => void;
  onRecord: () => void;
  onSend: () => void;
  onDiscard: () => void;
  demo?: boolean;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const capturing = listening || transcribing;
  const visibleText = capturing ? liveText : input;
  const inputRef = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const field = inputRef.current;
    if (!field) return;
    field.style.height = "auto";
    field.style.height = `${Math.max(44, Math.min(88, field.scrollHeight))}px`;
    if (capturing) field.scrollTop = field.scrollHeight;
  }, [visibleText, capturing]);
  const hasDraft = Boolean(input.trim());
  const canRecord = !hideMicrophone && sttReady;
  const action = listening
    ? "stop"
    : transcribing
      ? "transcribing"
      : hasDraft || hideMicrophone
        ? "send"
        : "record";
  const actionLabel = listening
    ? t("停止录音", "Stop recording")
    : transcribing
      ? t("正在转写", "Transcribing")
      : hasDraft || hideMicrophone
        ? t("发送", "Send")
        : t("录制法语", "Record French");
  return () => window.clearInterval(timer);
  }, [listening]);
  return (
    <div className="composerarea">
      {error && (
        <div className="error" role="alert">
          {error.includes("HTTP") || error.includes("[") ? <><span>{t("暂时无法完成请求，请重试。","Request failed. Please retry.")}</span><details><summary>{t("详情","Details")}</summary>{error}</details></> : error}
        </div>
      )}
      <div className={`composer ${listening ? "is-listening" : ""}`}>
        <textarea
          ref={inputRef}
          rows={1}
          aria-label={
            transcript
              ? t("编辑转写", "Edit transcript")
              : t("输入内容", "Message")
          }
          value={visibleText}
          readOnly={capturing}
          aria-busy={transcribing}
          maxLength={2000}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing &&
              !listening &&
              !transcribing &&
              !disabled &&
              hasDraft
            ) {
              event.preventDefault();
              onSend();
            }
          }}
          placeholder={
            listening
              ? demo
                ? t("演示录音…", "Demo recording…")
                : t("正在听你说…", "Listening…")
              : transcribing
                ? t("正在转写…", "Transcribing…")
                : t("输入或说一句法语…", "Say or type something in French…")
          }
          disabled={disabled && !capturing}
        />
        {transcript && !capturing && (
          <button type="button" className="composer-discard" disabled={disabled}
            onClick={onDiscard} aria-label={t("丢弃草稿", "Discard draft")}
            title={t("丢弃草稿", "Discard draft")}>
            <X size={15} />
          </button>
        )}
        <button
          type="button"
          className={`composer-action ${(hasDraft || hideMicrophone) && !listening ? "send" : "mic"} ${listening ? "recording" : ""}`}
          data-action={action}
          onClick={() => {
            if (disabled || transcribing) return;
            if (listening) onRecord();
            else if (hasDraft) onSend();
            else if (canRecord) onRecord();
          }}
          disabled={
            disabled || transcribing || (!listening && !hasDraft && !canRecord)
          }
          aria-label={actionLabel}
          aria-busy={transcribing}
          title={actionLabel}
        >
          {listening ? (
            <Square size={17} fill="currentColor" />
          ) : transcribing ? (
            <LoaderCircle size={21} className="action-loading" />
          ) : hasDraft || hideMicrophone ? (
            <ArrowUp size={21} />
          ) : (
            <Mic size={21} />
          )}
        </button>
      </div>
    </div>
  );
}
