import definitions from "./challenges.json";
import type { Topic } from "./types";
export const challengeDefinitions = definitions;
/** Prompt categories, in display order. */
export const promptCategories: Record<string, readonly [zh: string, en: string]> = {
  daily: ["生活", "Everyday"],
  public: ["公共场合", "In public"],
  friends: ["朋友室友", "Friends & flatmates"],
  france: ["法国特色", "French life"],
  study: ["学习与工作", "Study & work"],
  work: ["课堂职场", "Class & work"],
  society: ["社会", "Society"],
  food: ["饮食", "Food"],
  fest: ["节日", "Celebrations"],
  life: ["日常与家庭", "Daily life & family"],
  home: ["家居", "Home"],
  travel: ["出行", "Travel"],
  nature: ["自然", "Nature"],
  people: ["人物与职业", "People & jobs"],
  ideas: ["概念与想法", "Ideas"],
  fun: ["脑洞", "Just for fun"],
};
export const challengeFor = (topic?: Topic) =>
  Object.values(definitions).find((item) => item.id === topic);

export function challengeOpening(
  topic: Topic,
  config?: import("./types").ChallengeOptions | null,
) {
  const item = challengeFor(topic)!;
  const seed = config?.seed ?? 0;
  if (topic === "challenge_describe")
    return "Décris ton mot sans le nommer. Je vais essayer de le deviner à partir de tes indices.";
  const text = item.seeds[seed].fr;
  if (topic === "challenge_opinion")
    return `${text} Donne ton avis avec une raison et, si tu veux, un exemple.`;
  if (topic === "challenge_explain" || topic === "challenge_persuade")
    return text;
  if (topic === "challenge_react") return `${text} À toi : que réponds-tu ?`;
  if (topic === "challenge_story")
    return `${text} À toi : ajoute une ou deux phrases.`;
  return `Notre sujet : ${text} Tu es ${config?.side === "against" ? "contre" : "pour"} ; je présenterai le point de vue opposé. Quel est ton premier argument ?`;
}
