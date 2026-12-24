import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import { Studio } from "../components/Studio";
import { catalog } from "../lib/catalog";
import { demoApi } from "../lib/demo";
import { practiceGroups } from "../lib/practice-navigation";
import { hasPrep, prep } from "../lib/prep";

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  vi.stubGlobal(
    "URL",
    Object.assign(URL, {
      createObjectURL: () => "blob:x",
      revokeObjectURL() {},
    }),
  );
});
const click = async (name: string | RegExp) =>
  userEvent.click(await screen.findByRole("button", { name }));

it("offers a preparation sheet for every scene except challenges", () => {
  for (const scene of catalog)
    expect(hasPrep(scene.id)).toBe(scene.category !== "challenge");
  const listed = new Set<string>(
    practiceGroups.flatMap((group) => group.scenes.map((scene) => scene.id)),
  );
  for (const topic of Object.keys(prep))
    expect(listed.has(topic) || topic === "daily").toBe(true);
});

it("goes from preparation to rehearsal, cheat sheet, debrief and the next rehearsal", async () => {
  const session = vi.spyOn(demoApi, "session");
  render(<Studio demo />);
  await click(/A1-A2|刚起步/);
  expect(screen.queryByText("先告诉我你的法语大概怎么样")).toBeNull();
  await click("办事");
  await click(/CAF 房补.*看准备/);
  expect(screen.getByText("先记住这几句")).toBeVisible();
  await userEvent.click(screen.getByRole("checkbox", { name: /突发情况/ }));
  await click("开始演练");
  await screen.findByRole("textbox", { name: "输入内容" });
  expect(session.mock.lastCall?.[2]).toMatchObject({
    level: "A1-A2",
    scenario_variant: "surprise",
  });
  expect(session.mock.lastCall?.[2]?.goals).toHaveLength(3);
  await click("常用句");
  await userEvent.click(screen.getAllByRole("button", { name: "用这句" })[0]);
  expect(screen.getByRole("textbox", { name: "输入内容" })).not.toHaveValue("");
  await click("场景");
  const errand = screen.getByRole("region", { name: "刚练过的事" });
  await userEvent.click(within(errand).getByRole("button", { name: "出门前看小抄" }));
  await click("存到手机，没网也能看");
  expect(localStorage.getItem("parlons-sheets")).toContain("CAF 房补");
  await click(/复盘一下/);
  await userEvent.type(screen.getByRole("textbox"), "attestation");
  await click("帮我复盘");
  await click("就练这个");
  await screen.findByRole("textbox", { name: "输入内容" });
  expect(session.mock.lastCall?.[1]).toBe("caf");
  expect(session.mock.lastCall?.[2]?.review_targets?.length).toBeGreaterThan(0);
});

it("applies a level changed in the middle of a conversation, and only then", async () => {
  const chat = vi.spyOn(demoApi, "chat");
  render(<Studio demo />);
  await click("自由聊天");
  const send = async (text: string) => {
    await userEvent.type(
      await screen.findByRole("textbox", { name: "输入内容" }),
      text,
    );
    await click("发送");
    await vi.waitFor(
      () =>
        expect(screen.getByRole("textbox", { name: "输入内容" })).toBeEnabled(),
      { timeout: 3000 },
    );
  };
  await send("Bonjour");
  expect(chat.mock.lastCall?.[3]).not.toHaveProperty("level");
  await userEvent.click(screen.getByLabelText("Camille 与聊天设置"));
  await click("设置");
  await userEvent.selectOptions(screen.getByLabelText("练习级别"), "C1");
  await send("Encore");
  expect(chat.mock.lastCall?.[3]).toMatchObject({ level: "C1" });
});
