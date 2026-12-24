import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { PracticeHome } from "../components/PracticeHome";
it("keeps landing content and surprise settings at their intended navigation levels", async () => {
  const user = userEvent.setup();
  const start = vi.fn();
  render(<PracticeHome language="zh" onStart={start} onResume={vi.fn()} disabled={false} />);
  const surprise = "真实场景中加入随机意外";
  expect(screen.getByRole("heading", { name: "On parle ?" })).toBeVisible();
  expect(screen.getByText("从学会法语，到用法语生活。")).toBeVisible();
  expect(screen.queryByText("UN PEU, CHAQUE JOUR")).toBeNull();
  expect(screen.queryByLabelText(surprise)).toBeNull();
  expect(screen.getByRole("button", { name: "自由聊天" })).toHaveTextContent("想聊什么，就聊什么。");
  await user.click(screen.getByRole("button", { name: "自由聊天" }));
  expect(start).toHaveBeenLastCalledWith("daily");
  expect(screen.queryByText("即时纠错")).toBeNull();
  await user.click(screen.getByRole("button", { name: "办事" }));
  expect(screen.queryByText("从学会法语，到用法语生活。")).toBeNull();
  expect(screen.queryByRole("button", { name: "自由聊天" })).toBeNull();
  // Life admin also contains directly startable scenarios (renting, post, support).
  expect(screen.queryByLabelText(surprise)).toBeNull();
  expect(screen.getByRole("button", {name:/续居留.*看准备/})).toBeVisible();
  expect(screen.queryByLabelText(surprise)).toBeNull();
  await user.click(screen.getByRole("button", { name: /办理银行卡.*看准备/ }));
  expect(start).toHaveBeenLastCalledWith("bank_card");
  await user.click(screen.getByRole("button", { name: "表达挑战" }));
  expect(screen.getByRole("button", { name: "表达挑战" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.queryByLabelText(surprise)).toBeNull();
  expect(screen.queryByRole("button", { name: "自由聊天" })).toBeNull();
});

import { practiceGroups, seasonalScenes } from "../lib/practice-navigation";
import { catalog } from "../lib/catalog";
import { searchScenes } from "../lib/scene-search";
import { challengeDefinitions, promptCategories } from "../lib/challenges";
it("assigns every ordinary scenario exactly once to a nonempty subgroup",()=>{
  const topics=practiceGroups.flatMap(g=>g.scenes.map(s=>s.id));
  expect(topics.sort()).toEqual(catalog.filter(s=>s.id!=="daily" && s.category!=="challenge").map(s=>s.id).sort());
  for(const g of practiceGroups) expect(g.scenes.length).toBeGreaterThan(0);
  for(let month=0;month<12;month++) expect(seasonalScenes(new Date(2027,month,15))).toHaveLength(2);
});
it("gives every challenge prompt a known category and no duplicate",()=>{
  for(const kind of Object.values(challengeDefinitions)){
    expect(new Set(kind.seeds.map(s=>s.fr)).size).toBe(kind.seeds.length);
    for(const seed of kind.seeds) expect(promptCategories[seed.category]).toBeDefined();
  }
});
it.each([
  ["我想退押金","deposit"],["房东不退押金怎么办","deposit"],["罢工","strike_transport"],["游行","demo_street"],
  ["银行卡被盗刷","card_blocked"],["牙疼","dentist"],["préfecture","residence"],["prefecture","residence"],
  ["grève","strike_transport"],["wifi","internet_box"],["邻居太吵","neighbour_noise"],["理发","hairdresser"],
  ["找实习","internship"],["房补","caf"],["听不懂","clarify"],["面试","interview"],["lost card","card_blocked"],
  ["快递","parcel"],["钥匙锁在家里了","locksmith"],["感冒了去看医生","doctor"],["报税","tax"],["leboncoin","second_hand"],
])("finds %s among the first results",(query,topic)=>{
  expect(searchScenes(query,"zh").slice(0,3).map(hit=>hit.topic)).toContain(topic);
});
it("searches from home, offers an own situation, and opens preparation",async()=>{
  const user=userEvent.setup(); const scene=vi.fn(); const custom=vi.fn();
  render(<PracticeHome language="zh" onStart={vi.fn()} onScene={scene} onCustom={custom} onResume={vi.fn()} disabled={false}/>);
  await user.type(screen.getByRole("searchbox",{name:"搜索场景"}),"退押金");
  await user.click(screen.getByRole("button",{name:/^要回押金/}));
  expect(scene).toHaveBeenLastCalledWith("deposit");
  await user.click(screen.getByRole("button",{name:/用这句话帮我准备/}));
  expect(custom).toHaveBeenLastCalledWith("退押金");
});
it("starts a debate from the prompt list with the chosen side",async()=>{
  const user=userEvent.setup(); const start=vi.fn();
  render(<PracticeHome language="zh" onStart={start} onResume={vi.fn()} disabled={false}/>);
  await user.click(screen.getByRole("button",{name:"表达挑战"}));
  await user.click(screen.getByRole("button",{name:/讨论与辩论/}));
  await user.click(screen.getByRole("button",{name:"法国特色"}));
  expect(screen.queryByRole("button",{name:/支持: 远程办公/})).toBeNull();
  await user.click(screen.getByRole("button",{name:/反对: 罢工时应保证最低服务/}));
  const seed=challengeDefinitions.debate.seeds.findIndex(s=>s.zh==="罢工时应保证最低服务");
  expect(start).toHaveBeenLastCalledWith("challenge_debate",expect.objectContaining({challenge:{seed,side:"against",timer_seconds:0}}));
});
it("keeps interviews with job hunting and shows who you talk to",async()=>{
  const user=userEvent.setup(); const start=vi.fn();
  render(<PracticeHome language="zh" onStart={start} onResume={vi.fn()} disabled={false}/>);
  await user.click(screen.getByRole("button",{name:"学业与工作"}));
  for(const name of ["学校","求职与面试","职场"]) expect(screen.getByRole("heading",{name})).toBeVisible();
  expect(screen.getByRole("button",{name:/同事闲聊.*看准备/})).toHaveTextContent("茶水间的同事");
  await user.click(screen.getByRole("button",{name:/^面试/}));
  expect(start).toHaveBeenLastCalledWith("interview");
});

it("switches categories in place and returns home in one step", async () => {
  const user = userEvent.setup(); const start = vi.fn();
  render(<PracticeHome language="zh" onStart={start} onResume={vi.fn()} disabled={false}/>);
  await user.click(screen.getByRole("button",{name:"日常"}));
  expect(screen.getByRole("heading",{name:"吃喝"})).toBeVisible();
  expect(screen.getByRole("button",{name:/咖啡馆.*看准备/})).toBeVisible();
  expect(screen.queryByRole("button",{name:"面试"})).toBeNull();
  await user.click(screen.getByRole("button",{name:"社交"}));
  expect(screen.getByRole("button",{name:"社交"})).toHaveAttribute("aria-pressed","true");
  expect(screen.queryByRole("heading",{name:"吃喝"})).toBeNull();
  expect(screen.getByRole("button",{name:/朋友闲聊.*看准备/})).toBeVisible();
  expect(start).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button",{name:"返回"}));
  expect(screen.getByRole("heading",{name:"On parle ?"})).toBeVisible();
});
