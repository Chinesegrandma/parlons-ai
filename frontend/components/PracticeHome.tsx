import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Coffee,
  Ear,
  GraduationCap,
  KeyRound,
  MessagesSquare,
  Siren,
  X,
} from "lucide-react";
import { catalog } from "../lib/catalog";
import type { Language, PracticeOptions, Topic } from "../lib/types";
const sections = [
  {
    id: "admin",
    zh: "办事",
    en: "Life admin",
    subZh: "银行、医院、CAF、居留、社保",
    subEn: "Bank, doctor, CAF, residence permit",
    icon: Building2,
  },
  {
    id: "housing",
    zh: "住房",
    en: "Housing",
    subZh: "看房、验房、报修、退押金",
    subEn: "Viewings, inspections, repairs, deposit",
    icon: KeyRound,
  },
  {
    id: "daily",
    zh: "日常",
    en: "Everyday life",
    subZh: "用餐、购物、交通、取包裹",
    subEn: "Food, shopping, transport, parcels",
    icon: Coffee,
  },
  {
    id: "social",
    zh: "社交",
    en: "Social life",
    subZh: "认识朋友、邀请与婉拒",
    subEn: "Meeting people, invitations",
    icon: MessagesSquare,
  },
  {
    id: "study",
    zh: "学业与工作",
    en: "Study & work",
    subZh: "选课、找老师、入职、开会",
    subEn: "Courses, teachers, first day, meetings",
    icon: GraduationCap,
  },
  {
    id: "interview",
    zh: "面试",
    en: "Interviews",
    subZh: "介绍经历，回答追问",
    subEn: "Your background and follow-ups",
    icon: BriefcaseBusiness,
  },
  {
    id: "emergency",
    zh: "紧急情况",
    en: "Emergencies",
    subZh: "报警、叫救护车",
    subEn: "Reporting a theft, calling for help",
    icon: Siren,
  },
  {
    id: "clarify",
    zh: "听不懂怎么办",
    en: "When you don’t understand",
    subZh: "请对方放慢、重复、写下来",
    subEn: "Ask to slow down, repeat, write it",
    icon: Ear,
  },
];
const groups: Record<string, readonly [string, string]> = {
  bank: ["银行", "Bank"],
  hospital: ["医院", "Hospital"],
  school: ["学校", "School"],
  phone: ["手机与客服", "Phone & support"],
  work: ["职场", "Work"],
};
export type Browse = { category: string; group: string };
export function PracticeHome({
  language,
  onStart,
  onScene,
  disabled,
  onResume,
  canResume = true,
  onCustom,
  onHistory,
  browse: controlled,
  onBrowse,
  askLevel = false,
  onLevel,
  outing,
  onDebrief,
  onSheet,
  onDismissOuting,
}: {
  language: Language;
  /** Free chat starts immediately. */
  onStart: (topic: Topic) => void;
  /** Every other scene opens its preparation first. */
  onScene: (topic: Topic) => void;
  disabled: boolean;
  onResume: () => void;
  canResume?: boolean;
  onCustom?: (text: string) => void;
  onHistory?: () => void;
  /** Kept by the parent so coming back lands on the same list. */
  browse?: Browse;
  onBrowse?: (value: Browse) => void;
  askLevel?: boolean;
  onLevel?: (level: PracticeOptions["level"]) => void;
  /** Title of the last rehearsed errand, while it is still recent. */
  outing?: string;
  onDebrief?: () => void;
  onSheet?: () => void;
  onDismissOuting?: () => void;
}) {
  const [custom, setCustom] = useState("");
  const [own, setOwn] = useState<Browse>({ category: "", group: "" });
  const browse = controlled || own;
  const setBrowse = onBrowse || setOwn;
  const { category, group } = browse;
  const t = (zh: string, en: string) => (language === "en" ? en : zh);
  const current = sections.find((section) => section.id === category);
  const inCategory = (id: string) =>
    catalog.filter((scene) => scene.category === id && scene.id !== "daily");
  const available = inCategory(category).filter(
    (scene) => !group || scene.group === group,
  );
  const grouped = [
    ...new Set(available.map((scene) => scene.group).filter(Boolean)),
  ] as string[];
  const groupName = (id: string) => groups[id][language === "en" ? 1 : 0];
  return (
    <main className="practice-home">
      {!category && (
        <div className="home-intro">
          <span className="eyebrow">UN PEU, CHAQUE JOUR</span>
          <h1>
            {t(
              "让法语，走进你的生活。",
              "A little French. A little more life.",
            )}
          </h1>
          <p>
            {t(
              "出门前先练一遍：准备一分钟，演练几分钟，带着小抄出发。",
              "Rehearse before you go: prepare for a minute, practise, then take your cheat sheet.",
            )}
          </p>
        </div>
      )}
      {askLevel && onLevel && !category && (
        <section className="home-card" aria-label={t("你的水平", "Your level")}>
          <h2>{t("你现在的法语大概怎么样？", "How is your French today?")}</h2>
          <p>
            {t(
              "AI 会按这个调整难度，之后随时能在设置里改。",
              "This sets the difficulty. Change it any time in Settings.",
            )}
          </p>
          <div className="level-choices">
            <button onClick={() => onLevel("A1-A2")}>
              <strong>A1–A2</strong>
              {t("能说简单句子", "Simple sentences")}
            </button>
            <button onClick={() => onLevel("B1-B2")}>
              <strong>B1–B2</strong>
              {t("能聊天，办事会紧张", "I can chat, errands are stressful")}
            </button>
            <button onClick={() => onLevel("C1")}>
              <strong>C1</strong>
              {t("流利，想更地道", "Fluent, want to sound natural")}
            </button>
          </div>
        </section>
      )}
      {outing && !category && (
        <section
          className="home-card outing-card"
          aria-label={t("出门后复盘", "Debrief")}
        >
          <button
            className="dismiss-outing"
            aria-label={t("不再提示", "Dismiss")}
            onClick={onDismissOuting}
          >
            <X size={17} />
          </button>
          <h2>{t(`「${outing}」办得怎么样？`, `How did “${outing}” go?`)}</h2>
          <p>
            {t(
              "刚才哪句没听懂？记下来，下次就练它。",
              "Which sentence did you miss? Note it and practise it next.",
            )}
          </p>
          <div className="prep-buttons">
            <button className="primary-action" onClick={onDebrief}>
              {t("回来复盘", "Debrief")}
            </button>
            <button className="end-review" onClick={onSheet}>
              {t("还没去，看小抄", "Not yet, show cheat sheet")}
            </button>
          </div>
        </section>
      )}
      {category ? (
        <>
          <div className="category-heading">
            <button
              onClick={() =>
                setBrowse(
                  group ? { category, group: "" } : { category: "", group: "" },
                )
              }
            >
              <ArrowLeft size={16} />
              {t("返回", "Back")}
            </button>
            <h2>{group ? groupName(group) : current?.[language]}</h2>
            <p>
              {t(
                "选好后先看一分钟准备，再开始演练。",
                "Pick one: a minute of preparation, then the rehearsal.",
              )}
            </p>
          </div>
          <div className="subscene-grid">
            {!group &&
              grouped.map((id) => (
                <button
                  className="subscene-card"
                  key={id}
                  onClick={() => setBrowse({ category, group: id })}
                >
                  <span>{groupName(id)}</span>
                  <small>{t("查看具体事项", "Choose a situation")}</small>
                  <ArrowUpRight size={18} />
                </button>
              ))}
            {available
              .filter((scene) => group || !scene.group)
              .map((scene) => (
                <button
                  className="subscene-card"
                  key={scene.id}
                  disabled={disabled}
                  onClick={() => onScene(scene.id)}
                >
                  <span>{scene[language]}</span>
                  <small>{t("准备并演练", "Prepare & rehearse")}</small>
                  <ArrowUpRight size={18} />
                </button>
              ))}
          </div>
        </>
      ) : (
        <div className="category-grid">
          {sections.map(({ icon: Icon, ...section }, index) => {
            const scenes = inCategory(section.id);
            return (
              <button
                aria-label={section[language]}
                className={`category-card category-${section.id}`}
                key={section.id}
                disabled={disabled}
                onClick={() =>
                  scenes.length === 1
                    ? onScene(scenes[0].id)
                    : setBrowse({ category: section.id, group: "" })
                }
              >
                <div>
                  <span className="category-icon">
                    <Icon size={25} />
                  </span>
                  <small>0{index + 1}</small>
                </div>
                <h2>{section[language]}</h2>
                <p>{section[language === "en" ? "subEn" : "subZh"]}</p>
                <span className="category-footer">
                  {scenes.length === 1
                    ? t("准备并演练", "Prepare & rehearse")
                    : t("探索场景", "Explore situations")}
                  <ArrowUpRight size={18} />
                </span>
              </button>
            );
          })}
        </div>
      )}
      {onCustom && (
        <details className="custom-practice">
          <summary>
            {t(
              "没有你的情况？自己描述一个",
              "Not listed? Describe your own situation",
            )}
          </summary>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (custom.trim()) onCustom(custom.trim());
            }}
          >
            <label>
              {t("你要去做什么？", "What do you need to do?")}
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
              {t("帮我准备", "Prepare me")} →
            </button>
          </form>
        </details>
      )}
      {!category && (
        <div className="home-quick">
          <div>
            <span className="quick-mark">✦</span>
            <h2>{t("不选场景，也可以聊。", "Just feel like talking?")}</h2>
            <p>
              {t(
                "从今天发生的小事开始，AI 会主动带你聊下去。",
                "Start with your day. Your partner will ask the next question.",
              )}
            </p>
          </div>
          <button disabled={disabled} onClick={() => onStart("daily")}>
            {t("直接开始聊天", "Start chatting")} <ArrowUpRight size={18} />
          </button>
        </div>
      )}
      <div className="home-links">
        {canResume && (
          <button
            className="resume-session"
            disabled={disabled}
            onClick={onResume}
          >
            {t("继续上次对话", "Resume previous conversation")} →
          </button>
        )}
        {onHistory && (
          <button className="resume-session" onClick={onHistory}>
            {t("练习记录", "Past rehearsals")} →
          </button>
        )}
      </div>
    </main>
  );
}
