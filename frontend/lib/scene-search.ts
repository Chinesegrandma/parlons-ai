import { catalog } from "./catalog";
import { challengeDefinitions } from "./challenges";
import { hasPrep, prep } from "./prep";
import { groupOf } from "./practice-navigation";
import { sceneWords } from "./scene-words";
import type { Language, Topic } from "./types";

export type SearchHit = { topic: Topic; seed?: number; title: string; place: string };
const plain = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/’/g, "'").toLowerCase();
const HAN = /[\u3400-\u9fff]+/g;
/** Too common in a typed request to say anything about the scene. */
const FILLER = /家里|我想要?|我要|怎么办?|怎样|如何|可以|什么|一个|一下|练习|法语|的|了|吗|去/g;

type Entry = { zh: string; en: string; text: string; prompt?: boolean; hit: (language: Language) => SearchHit };
let index: Entry[] | undefined;
function entries(): Entry[] {
  const scenes = catalog.flatMap((scene): Entry[] => {
    const topic: Topic = scene.id;
    if (!hasPrep(topic)) return [];
    const { words, search } = sceneWords[topic];
    const group = groupOf(topic);
    return [{
      zh: scene.zh,
      en: plain(scene.en),
      text: plain([search, ...prep[topic].partner, ...words.flat(), ...prep[topic].goals.flat()].join(" ")),
      hit: (language) => ({ topic, title: scene[language], place: group?.[language] || "" }),
    }];
  });
  // The guessing word stays hidden until the learner chooses it.
  const prompts = Object.values(challengeDefinitions)
    .filter((item) => item.id !== "challenge_describe")
    .flatMap((item) =>
      item.seeds.map((seed, position): Entry => ({
        zh: seed.zh,
        en: plain(seed.en),
        prompt: true,
        text: plain(`${item.zh} ${item.en} ${seed.fr}`),
        hit: (language) => ({ topic: item.id as Topic, seed: position, title: seed[language], place: item[language] }),
      })),
    );
  return [...scenes, ...prompts];
}

export function searchScenes(query: string, language: Language, limit = 8): SearchHit[] {
  const wanted = plain(query);
  const latin = wanted.replace(HAN, " ").split(/[^a-z0-9]+/).filter((word) => word.length > 1);
  const han = (wanted.replace(FILLER, " ").match(HAN) || []);
  const pieces = han.flatMap((run) =>
    run.length < 3 ? [run] : [run, ...Array.from({ length: run.length - 1 }, (_, i) => run.slice(i, i + 2))],
  );
  if (!latin.length && !pieces.length) return [];
  index ??= entries();
  const scored = index.map((entry) => {
    let score = 0;
    for (const word of latin) {
      const start = new RegExp(`(^|[^a-z0-9])${word}`);
      if (start.test(entry.en)) score += 6;
      if (start.test(entry.text)) score += 4;
    }
    for (const piece of pieces) {
      if (entry.zh.includes(piece)) score += piece.length * 3;
      if (entry.text.includes(piece)) score += piece.length * 2;
    }
    // Someone with an errand comes first; challenge prompts only fill in.
    return { entry, score: entry.prompt ? score / 2 : score };
  });
  const best = Math.max(...scored.map((item) => item.score));
  return scored
    .filter((item) => item.score > 0 && item.score >= best * 0.3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.entry.hit(language));
}
