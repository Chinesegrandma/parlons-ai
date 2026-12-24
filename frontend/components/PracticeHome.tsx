import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Coffee,
  GraduationCap,
  MessagesSquare,
  HeartPulse,
  House,
  PartyPopper,
  Search,
  TrainFront,
  Sparkles,
  X,
} from "lucide-react";
import { ChallengeSetup } from "./ChallengeSetup";
import { challengeFor } from "../lib/challenges";
import { catalog } from "../lib/catalog";
import { hasPrep, label, prep } from "../lib/prep";
import { practiceGroups, sceneTitle, seasonalScenes } from "../lib/practice-navigation";
import { searchScenes } from "../lib/scene-search";
import { dailyLesson, dueCards, localDay, practiceStreak, type Notebook } from "../lib/learning";
import type { Language, Topic, PracticeOptions } from "../lib/types";
const sections = [
  {
    id: "daily",
    zh: "日常",
    en: "Everyday life",
    subZh: "吃喝、购物、理发、健身",
    subEn: "Food, shopping and local services",
    icon: Coffee,
  },
  {
    id: "travel",
    zh: "出行",
    en: "Getting around",
    subZh: "买票、问路、晚点、住酒店",
    subEn: "Tickets, directions, delays and hotels",
    icon: TrainFront,
  },
  {
    id: "housing",
    zh: "住房",
    en: "Housing",
    subZh: "找房、验房、报修、退押金",
    subEn: "Renting, repairs and deposits",
    icon: House,
  },
  {
    id: "admin",
    zh: "办事",
    en: "Life admin",
    subZh: "居留、房补、银行、手机、包裹",
    subEn: "Permits, benefits, banking, phone and post",
    icon: Building2,
  },
  {
    id: "health",
    zh: "健康与紧急",
    en: "Health & emergencies",
    subZh: "看病、药房、急诊、报警",
    subEn: "Doctors, pharmacy and emergencies",
    icon: HeartPulse,
  },
  {
    id: "social",
    zh: "社交",
    en: "Social life",
    subZh: "认识人、相处、邀请、约会",
    subEn: "Meeting people, friendship and dates",
    icon: MessagesSquare,
  },
  {
    id: "study",
    zh: "学业与工作",
    en: "Study & work",
    subZh: "选课、报告、面试、职场",
    subEn: "Courses, interviews and the office",
    icon: GraduationCap,
  },
  {
    id: "france",
    zh: "法国特色",
    en: "Only in France",
    subZh: "罢工、游行、apéro、节日",
    subEn: "Strikes, demonstrations, apéro and traditions",
    icon: PartyPopper,
  },
  {
    id: "challenge",
    zh: "表达挑战",
    en: "Expression challenges",
    subZh: "七种玩法，换一种方式开口",
    subEn: "Seven playful ways to speak up",
    icon: Sparkles,
  },
];
export function PracticeHome({
  language,
  onStart,
  disabled,
  onResume,
  canResume = true,
  onCustom,
  level = "B1-B2",
  book,
  onReview,
  onRehearse,
  onStudy,
  onScene = onStart,
  askLevel = false,
  onLevel,
  outing,
  onDebrief,
  onSheet,
  onDismissOuting,
}: {
  /** Opens the one-minute preparation instead of starting straight away. */
  onScene?: (topic: Topic) => void;
  askLevel?: boolean;
  onLevel?: (level: PracticeOptions["level"]) => void;
  /** Title of the errand rehearsed recently. */
  outing?: string;
  onDebrief?: () => void;
  onSheet?: () => void;
  onDismissOuting?: () => void;
  language: Language;
  onStart: (topic: Topic, options?: Partial<PracticeOptions>) => void;
  level?: PracticeOptions["level"];
  disabled: boolean;
  onResume: () => void;
  canResume?: boolean;
  onCustom?: (text: string) => void;
  book?: Notebook;
  onReview?: () => void;
  onRehearse?: () => void;
  onStudy?: () => void;
}) {
  const [selected, setSelected] = useState<Topic | null>(null);
  const [custom, setCustom] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const tabsRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const previousView = useRef("");
  useEffect(() => {
    const view = `${category}:${selected ?? ""}`;
    if (previousView.current && previousView.current !== view) {
      window.scrollTo?.(0, 0);
      mainRef.current?.focus({ preventScroll: true });
    }
    previousView.current = view;
  }, [category, selected]);
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const history = book?.practiceHistory || [];
  const today = history.some(r => r.day === localDay());
  const lesson = dailyLesson(history);
  const due = book ? dueCards(book) : [];
  const current = sections.find((section) => section.id === category);
  const subgroups = practiceGroups.filter(g=>g.category===category);
  useEffect(() => {
    const strip = tabsRef.current;
    const active = strip?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
    if (!strip || !active) return;
    if (active.offsetLeft < strip.scrollLeft || active.offsetLeft + active.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = Math.max(0, active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2);
    }
  }, [category, selected, language]);
  const hits = query.trim() ? searchScenes(query, language) : [];
  const partnerOf = (topic: Topic) => (hasPrep(topic) ? label(prep[topic].partner, language) : "");
  const challenges = catalog.filter(scene => scene.category === "challenge");
  if (selected)
    return (
      <main ref={mainRef} tabIndex={-1} className="practice-home scene-selection">
        <ChallengeSetup
          key={selected}
          topic={selected}
          language={language}
          initialLevel={level}
          disabled={disabled}
          onBack={() => setSelected(null)}
          onStart={onStart}
        />
      </main>
    );
  return (
    <main
      ref={mainRef}
      tabIndex={-1}
      className={`practice-home ${category ? "scene-selection" : ""} ${category === "challenge" ? "challenge-home" : ""}`}
    >
      {!category && (
        <>
          <div className="home-intro">
            <h1 lang="fr">On parle ?</h1>
            <p>
              {t(
                "从学会法语，到用法语生活。",
                "From learning French to living in French.",
              )}
            </p>
          </div>
          <section className="scene-search" role="search">
            <label>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                maxLength={200}
                aria-label={t("搜索场景", "Search situations")}
                placeholder={t("要去办什么？试试“退押金”“罢工”", "What’s coming up? Try “deposit”, “strike”")}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            {query.trim() && (
              <div className="scene-menu-card search-results" aria-live="polite">
                {hits.map((hit) => (
                  <button
                    type="button"
                    className="scene-menu-item"
                    key={`${hit.topic}-${hit.seed ?? ""}`}
                    disabled={disabled}
                    onClick={() =>
                      hit.seed === undefined
                        ? onScene(hit.topic)
                        : onStart(hit.topic, { level, challenge: { seed: hit.seed, side: "for", timer_seconds: 0 } })
                    }
                  >
                    <span>{hit.title}<small>{hit.place}</small></span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                ))}
                {onCustom && (
                  <button type="button" className="scene-menu-item" disabled={disabled} onClick={() => onCustom(query.trim())}>
                    <span>
                      {t("都不是？用这句话帮我准备", "None of these? Prepare my own")}
                      <small>{query.trim()}</small>
                    </span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                )}
                {!hits.length && !onCustom && <p role="status">{t("没有找到，换个词试试。", "Nothing found. Try another word.")}</p>}
              </div>
            )}
          </section>
          {askLevel && onLevel && (
            <section className="home-card" aria-label={t("你的法语水平", "Your French level")}>
              <h2>{t("先告诉我你的法语大概怎么样", "First, how is your French?")}</h2>
              <div className="level-choices">
                {([
                  ["A1-A2", t("刚起步", "Starting out"), t("会简单句子，说得慢", "Simple sentences, slowly")],
                  ["B1-B2", t("能交流", "Getting by"), t("日常能聊，办事会紧张", "Everyday talk, nervous at counters")],
                  ["C1", t("挺流利", "Fluent"), t("想更自然、更地道", "Aiming to sound natural")],
                ] as const).map(([id, name, hint]) => (
                  <button key={id} type="button" onClick={() => onLevel(id)}>
                    <strong>{name}</strong><small>{hint}</small>
                  </button>
                ))}
              </div>
              <small>{t("以后可以在设置里随时改。", "You can change this in Settings at any time.")}</small>
            </section>
          )}
          {outing && (
            <section className="home-card outing-card" aria-label={t("刚练过的事", "Your errand")}>
              <button type="button" className="dismiss-outing" aria-label={t("不用了", "Dismiss")} onClick={onDismissOuting}><X size={16} /></button>
              <h2>{t("准备去：", "Getting ready: ")}{outing}</h2>
              <p>{t("练好了就出门试试，回来告诉我哪里卡住了。", "Rehearse, go for it, then tell me where you got stuck.")}</p>
              <div className="prep-buttons">
                <button type="button" className="primary-action" disabled={disabled} onClick={onRehearse}>{t("再练一次", "Rehearse again")} →</button>
                <button type="button" className="end-review" onClick={onSheet}>{t("出门前看小抄", "Cheat sheet")}</button>
                <button type="button" className="end-review" onClick={onDebrief}>{t("真的去过了，说说情况", "I’ve been: how it went")}</button>
              </div>
            </section>
          )}
          {book && (
            <section className="daily-practice" aria-label={t("今日练习", "Daily practice")}>
              <div className="daily-heading"><span>{t("今日练习", "Daily practice")}</span><small>{today ? t("今天已练习", "Practiced today") : t("每天一点", "A little every day")}{practiceStreak(history) > 0 ? t(" · 连续 ", " · Streak ") + practiceStreak(history) + t(" 天", " days") : ""}</small></div>
              <button className="daily-main" disabled={disabled} onClick={() => onStart(lesson.topic, {scene: language === "zh" ? lesson.title : lesson.titleEn, situation: lesson.situation, opening: lesson.opening, goals: language === "zh" ? lesson.goals : lesson.goalsEn,})}>
                <span><strong>{language === "zh" ? lesson.title : lesson.titleEn}</strong><small>{t("约 ", "About ")}{lesson.minutes}{t(" 分钟", " min")}</small></span><ArrowUpRight size={20}/>
              </button>
              {due.length > 0 && onReview && <button className="daily-secondary" disabled={disabled} onClick={() => onReview()}>{t(`复习 ${due.length} 句`, `Review ${due.length} sentences`)} <ArrowUpRight size={15}/></button>}
              {onStudy && <button className="daily-secondary" onClick={onStudy}>{t("我的学习", "My learning")} <ArrowUpRight size={15}/></button>}
            </section>
          )}
          {canResume && <button className="resume-session" disabled={disabled} onClick={onResume}>{t("继续上次对话", "Resume previous conversation")} →</button>}
          <button
            type="button"
            className="home-quick free-chat-entry"
            aria-label={t("自由聊天", "Free chat")}
            disabled={disabled}
            onClick={() => onStart("daily")}
          >
            <span className="free-chat-icon" aria-hidden="true">✦</span>
            <span className="free-chat-copy">
              <strong>{t("自由聊天", "Free chat")}</strong>
              <small>{t("想聊什么，就聊什么。", "Talk about anything.")}</small>
            </span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </button>
        </>
      )}
      {category ? (
        <>
          <div className="category-heading">
            <button type="button" onClick={() => setCategory("")}>
              <ArrowLeft size={16} />
              {t("返回", "Back")}
            </button>
            <h2>{current?.[language]}</h2>
          </div>
          <nav ref={tabsRef} className="scene-category-tabs" aria-label={t("练习分类", "Practice categories")}>
            {sections.map(section => (
              <button type="button" key={section.id} aria-pressed={category === section.id}
                disabled={disabled} onClick={() => setCategory(section.id)}>
                {section[language]}
              </button>
            ))}
          </nav>
          <div className="scene-menu">
            {subgroups.map(group => (
              <section key={group.id} className="scene-menu-group" aria-labelledby={"group-" + group.id}>
                <h3 id={"group-" + group.id}>{group[language]}</h3>
                <div className="scene-menu-card">
                  {group.scenes.map(scene => (
                    <button type="button" className="scene-menu-item" key={scene.id}
                      aria-label={sceneTitle(scene.id, language) + " " + t("看准备", "Prepare")}
                      disabled={disabled} onClick={() => onScene(scene.id)}>
                      <span>{sceneTitle(scene.id, language)}<small>{partnerOf(scene.id)}</small></span><ArrowUpRight size={17} aria-hidden="true"/>
                    </button>
                  ))}
                </div>
              </section>
            ))}
            {category === "challenge" && <div className="scene-menu-card">
              {challenges.map(scene => (
                <button type="button" key={scene.id} className="scene-menu-item" disabled={disabled} onClick={() => setSelected(scene.id)}>
                  <span>{scene[language]}<small>{language === "en" ? challengeFor(scene.id)?.descriptionEn : challengeFor(scene.id)?.descriptionZh}{" · "}{challengeFor(scene.id)?.seeds.length}{t(" 题", " prompts")}</small></span>
                  <ArrowUpRight size={17} aria-hidden="true"/>
                </button>
              ))}
            </div>}
          </div>

        </>
      ) : (
        <>
        <section className="season-row" aria-label={t("这个月在法国", "This month in France")}>
          <span>{t("这个月在法国", "This month in France")}</span>
          {seasonalScenes().map((topic) => (
            <button type="button" key={topic} disabled={disabled} onClick={() => onScene(topic)}>
              {sceneTitle(topic, language)}
            </button>
          ))}
        </section>
        <div className="category-grid">
          {sections.map(({ icon: Icon, ...section }) => (
            <button
              aria-label={section[language]}
              className={`category-card category-${section.id}`}
              key={section.id}
              disabled={disabled}
              onClick={() => setCategory(section.id)}
            >
              <div>
                <span className="category-icon">
                  <Icon size={25} />
                </span>

              </div>
              <h2>{section[language]}</h2>
              <p>{section[language === "en" ? "subEn" : "subZh"]}</p>
              <span className="category-footer">
                <ArrowUpRight size={18} />
              </span>
            </button>
          ))}
        </div>
        </>
      )}
      {onCustom && !category && (
        <details className="custom-practice">
          <summary>
            {t("自定义一个真实情境", "Create your own situation")}
          </summary>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (custom.trim()) onCustom(custom.trim());
            }}
          >
            <label>
              {t("你想练习什么？", "What would you like to practice?")}
              <textarea
                maxLength={1000}
                rows={3}
                value={custom}
                onChange={(event) => setCustom(event.target.value)}
                placeholder={t(
                  "例如：向老师解释我为什么需要延期交作业。",
                  "For example: ask your teacher for a deadline extension.",
                )}
              />
            </label>
            <button
              className="end-review"
              disabled={disabled || !custom.trim()}
            >
              {t("帮我准备", "Prepare it")} →
            </button>
          </form>
        </details>
      )}
    </main>
  );
}
