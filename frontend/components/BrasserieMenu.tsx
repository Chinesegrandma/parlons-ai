import { useEffect, useRef, useState } from "react";
import { BookOpen, X } from "lucide-react";
import { photoOf } from "../lib/photos";
import type { Language } from "../lib/types";
import { venues, type Venue, type VenueItem } from "../lib/venues";
import { PhotoViewer } from "./PhotoViewer";

const euro = new Intl.NumberFormat("fr-FR", {maximumFractionDigits: 2, minimumFractionDigits: 2});

const priceOf = (price?: number) => price === undefined ? ""
  : price ? (Number.isInteger(price) ? price : euro.format(price)) + " €" : "Offerte";

export function MenuInvitation({open, venue}: {venue: Venue; open: () => void}) {
  const place = venues[venue];
  const [first, middle, last] = place.initials;
  return <button className={"menu-invitation " + venue} onClick={open} lang="fr">
    <span className="menu-mini-cover" aria-hidden="true">{first}<span>{middle}</span>{last}</span>
    <span><strong>{place.name}</strong><small>{place.teaser}</small>
    <b>{place.open} <BookOpen size={14}/></b></span>
  </button>;
}

export function BrasserieMenu({language, close, ask, venue}: {
  venue: Venue; language: Language; close: () => void; ask: (text: string) => void;
}) {
  const [section, setSection] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [tall, setTall] = useState(false);
  const [zoomed, setZoomed] = useState<VenueItem | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  const startY = useRef(0);
  const list = useRef<HTMLDivElement>(null);
  const dismiss = useRef<HTMLButtonElement>(null);
  const closeRef = useRef(close);
  closeRef.current = close;
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    dismiss.current?.focus({preventScroll:true});
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") closeRef.current(); };
    window.addEventListener("keydown", escape);
    return () => {window.removeEventListener("keydown", escape); previous?.focus({preventScroll:true});};
  }, []);
  const place = venues[venue];
  const [title, dishes] = Object.entries(place.sections)[section];
  const shown = (dish: VenueItem) => {
    const photo = photoOf(dish.name);
    return photo && !missing.includes(photo.id) ? photo : undefined;
  };
  const pictured = dishes.some(shown);
  const zoomedPhoto = zoomed && shown(zoomed);
  const thing = place.short.toLowerCase();
  return <aside className={`brasserie-sheet ${venue}${tall ? " tall" : ""}`} aria-label={place.label} lang="fr">
    <button className="menu-handle" aria-label={(tall ? "Réduire " : "Agrandir ") + thing} onClick={()=>setTall(!tall)}
      onTouchStart={e=>{startY.current=e.touches[0].clientY;}}
      onTouchEnd={e=>{const delta=e.changedTouches[0].clientY-startY.current; if(delta < -32)setTall(true); if(delta > 32){if(tall)setTall(false);else close();}}}><span/></button>
    <button ref={dismiss} className="menu-dismiss" aria-label={"Fermer " + thing} onClick={close}><X size={18}/></button>
    <header className="menu-mast">
      <div className="brasserie-etching" aria-hidden="true"/>
      <p>{place.kicker}</p>
      <h2>{place.title[0]} <em>{place.title[1]}</em> {place.title[2]}</h2>
      <div className="menu-fleur" aria-hidden="true">✿</div>
    </header>
    <nav className="menu-sections" aria-label="Rubriques">{place.tabs.map((label,i)=>
      <button key={label} aria-pressed={section===i} onClick={()=>{setSection(i);setExpanded(null);list.current?.scrollTo?.(0,0);}}>{label}</button>)}</nav>
    <div className="menu-items" ref={list}>
      <h3>{title}</h3>
      {dishes.map(dish=>{const photo = shown(dish); return <div key={dish.name} className={"menu-dish" + (pictured ? " pictured" : "")}>
        {photo && <button className="dish-photo" aria-label={(language==="zh" ? "放大图片：" : "Enlarge photo: ")+dish.name} onClick={()=>setZoomed(dish)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/menu/${photo.id}-s.webp`} alt="" width={56} height={56} loading="lazy" onError={()=>setMissing(ids=>[...ids, photo.id])}/>
        </button>}
        <button className="dish-line" aria-expanded={expanded===dish.name} onClick={()=>setExpanded(expanded===dish.name ? null : dish.name)}>
          <span><strong>{dish.name}</strong><small>{dish.detail}</small></span>
          <span className="menu-price">{priceOf(dish.price)}{dish.unit && <small>{dish.unit}</small>}</span>
        </button>
        {expanded===dish.name && (dish.lines ? <div className="dish-lines">
          <span lang={language==="zh" ? "zh-CN" : "en"}>{dish[language]}</span>
          {dish.lines.map(([french, zh, en])=><button key={french} onClick={()=>ask(french)}>
            {french}<small lang={language==="zh" ? "zh-CN" : "en"}>{language==="zh" ? zh : en}</small>
          </button>)}
        </div> : <div className="dish-meaning"><span>{dish[language]}</span><button onClick={()=>ask('Pouvez-vous me parler de ce choix sur la carte : « '+dish.name+' » ?')}>{language==="zh" ? place.askLabel : "Ask about this item"}</button></div>)}
      </div>;})}
    </div>
    {zoomed && zoomedPhoto && <PhotoViewer photo={zoomedPhoto} name={zoomed.name} meaning={zoomed[language]} language={language}
      price={priceOf(zoomed.price) + (zoomed.unit ? " " + zoomed.unit : "")} close={()=>setZoomed(null)}/>}
  </aside>;
}
