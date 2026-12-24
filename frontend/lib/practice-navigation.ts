import type { Topic } from "./types";
import { catalog } from "./catalog";

/** Labels only: which scenes belong to a group, and their order, come from the catalog. */
const labels = [
  ["daily", "clarify", "先学会求助", "Asking for help"],
  ["daily", "food", "吃喝", "Food & drink"],
  ["daily", "shopping", "购物", "Shopping"],
  ["daily", "services", "生活服务", "Local services"],
  ["travel", "city", "市内出行", "Around town"],
  ["travel", "trips", "长途与住宿", "Trips & stays"],
  ["housing", "find", "找房", "Finding a place"],
  ["housing", "moving", "入住与退租", "Moving in & out"],
  ["housing", "living", "住着遇到问题", "Problems at home"],
  ["admin", "paperwork", "居留、补助与税", "Permits, benefits & tax"],
  ["admin", "money", "银行与保险", "Banking & insurance"],
  ["admin", "phone", "手机与网络", "Phone & internet"],
  ["admin", "post", "邮寄与客服", "Post & customer support"],
  ["health", "care", "看病与药房", "Care & pharmacy"],
  ["health", "urgent", "紧急情况", "Emergencies"],
  ["social", "meeting", "认识人", "Meeting people"],
  ["social", "friends", "朋友相处", "Friendships"],
  ["social", "plans", "邀请与约会", "Invitations & dates"],
  ["study", "school", "学校", "School"],
  ["study", "job", "求职与面试", "Finding work"],
  ["study", "work", "职场", "At work"],
  ["france", "strike", "罢工与游行", "Strikes & demonstrations"],
  ["france", "table", "法式餐桌", "At the French table"],
  ["france", "codes", "相处的潜规则", "Unwritten rules"],
  ["france", "season", "节日与季节", "Through the year"],
] as const;

export const practiceGroups = labels.map(([category, id, zh, en]) => ({
  category,
  id,
  zh,
  en,
  scenes: catalog.filter(
    (scene) => scene.category === category && scene.group === id,
  ),
}));
export const groupOf = (topic: Topic) =>
  practiceGroups.find((group) => group.scenes.some((s) => s.id === topic));
export const sceneTitle = (topic: Topic, language: "zh" | "en") =>
  catalog.find((s) => s.id === topic)?.[language] || topic;

const byMonth: readonly (readonly Topic[])[] = [
  ["galette", "sales"],
  ["ask_leave", "cheese_shop"],
  ["internship", "strike_talk"],
  ["tax", "demo_street"],
  ["tax", "flea_market"],
  ["music_day", "sales"],
  ["bastille_day", "sales"],
  ["renting", "luggage_lost"],
  ["association", "school_office"],
  ["strike_transport", "neighbour_hello"],
  ["tu_vous", "strike_talk"],
  ["christmas_market", "dinner_guest"],
];
/** What people in France are likely to be dealing with this month. */
export const seasonalScenes = (today = new Date()) => byMonth[today.getMonth()];
