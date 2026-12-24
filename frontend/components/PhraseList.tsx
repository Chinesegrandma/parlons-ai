import type { ReactNode } from "react";
import { BookOpen, Check, Volume2 } from "lucide-react";
import type { Language, Phrase } from "../lib/types";

export function PhraseList({
  language,
  lines,
  speechReady,
  onSpeak,
  onSave,
  isSaved,
  action,
}: {
  language: Language;
  lines: Phrase[];
  speechReady: boolean;
  onSpeak: (text: string) => void;
  onSave?: (line: Phrase) => void;
  isSaved?: (text: string) => boolean;
  action?: (line: Phrase) => ReactNode;
}) {
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  return (
    <ul className="phrase-list">
      {lines.map((line) => (
        <li key={line.fr}>
          <div>
            <p lang="fr">{line.fr}</p>
            <small>{line.meaning}</small>
          </div>
          <div className="phrase-actions">
            <button
              type="button"
              disabled={!speechReady}
              aria-label={`${t("听", "Listen to")} ${line.fr}`}
              onClick={() => onSpeak(line.fr)}
            >
              <Volume2 size={18} />
            </button>
            {onSave && (
              <button
                type="button"
                disabled={isSaved?.(line.fr)}
                aria-label={
                  isSaved?.(line.fr)
                    ? `${t("已收藏", "Saved")} ${line.fr}`
                    : `${t("收藏", "Save")} ${line.fr}`
                }
                onClick={() => onSave(line)}
              >
                {isSaved?.(line.fr) ? (
                  <Check size={18} />
                ) : (
                  <BookOpen size={18} />
                )}
              </button>
            )}
            {action?.(line)}
          </div>
        </li>
      ))}
    </ul>
  );
}
