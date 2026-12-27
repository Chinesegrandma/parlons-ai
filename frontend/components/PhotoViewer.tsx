import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { Photo } from "../lib/photos";
import type { Language } from "../lib/types";

export function PhotoViewer({ photo, name, meaning, price, language, close }: {
  photo: Photo; name: string; meaning: string; price: string; language: Language; close: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    button.current?.focus({ preventScroll: true });
    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation(); // Only the photo closes, not the menu under it.
        closeRef.current();
      }
      if (event.key === "Tab") {
        const all = [...(root.current?.querySelectorAll<HTMLElement>("button, a") ?? [])];
        const edge = event.shiftKey ? all[0] : all.at(-1);
        if (document.activeElement === edge) {
          event.preventDefault();
          (event.shiftKey ? all.at(-1) : all[0])?.focus();
        }
      }
    };
    window.addEventListener("keydown", keys, true);
    return () => {
      window.removeEventListener("keydown", keys, true);
      previous?.focus({ preventScroll: true });
    };
  }, []);
  const zh = language === "zh";
  return createPortal(
    <div ref={root} className="photo-viewer" role="dialog" aria-modal="true" aria-label={name}
      onClick={(event) => { if (!(event.target as HTMLElement).closest("a")) close(); }}>
      <button ref={button} className="photo-close" aria-label={zh ? "关闭大图" : "Close photo"}><X size={22}/></button>
      <figure>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/menu/${photo.id}.webp`} alt={meaning} width={800} height={800}/>
        <figcaption>
          <strong lang="fr">{name}{price && <span>{price}</span>}</strong>
          <p lang={zh ? "zh-CN" : "en"}>{meaning}</p>
          <small>{zh ? "照片（已裁剪）：" : "Photo (cropped): "}
            <a href={photo.source} target="_blank" rel="noreferrer">{photo.artist}</a>
            {" · "}
            {photo.licenseUrl
              ? <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a>
              : photo.license}
          </small>
        </figcaption>
      </figure>
    </div>,
    document.body,
  );
}
