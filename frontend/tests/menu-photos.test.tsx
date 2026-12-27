import { existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { BrasserieMenu } from "../components/BrasserieMenu";
import photos from "../lib/photos.json";
import { venues } from "../lib/venues";

const folder = path.resolve(__dirname, "../public/menu");

it("credits every photo, ships it small, and shows it on a real menu line", () => {
  const lines = new Set(
    Object.values(venues).flatMap((place) =>
      Object.values(place.sections).flat().map((item) => item.name),
    ),
  );
  const names = photos.flatMap((photo) => photo.names);
  expect(new Set(names).size).toBe(names.length);
  for (const name of names) expect(lines.has(name), name).toBe(true);
  for (const photo of photos) {
    expect(photo.artist && photo.license, photo.id).toBeTruthy();
    expect(photo.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    expect(statSync(path.join(folder, `${photo.id}.webp`)).size).toBeLessThan(160_000);
    expect(statSync(path.join(folder, `${photo.id}-s.webp`)).size).toBeLessThan(16_000);
  }
  expect(existsSync(folder) && readdirSync(folder)).toHaveLength(photos.length * 2);
});

it("enlarges the photo, and Escape closes the photo before the menu", async () => {
  const close = vi.fn();
  render(<BrasserieMenu venue="bakery" language="zh" close={close} ask={() => {}} />);
  await userEvent.click(screen.getByRole("button", { name: "放大图片：Baguette" }));
  const viewer = screen.getByRole("dialog", { name: "Baguette" });
  expect(viewer).toHaveTextContent("普通法棍");
  expect(viewer).toHaveTextContent("1 €");
  expect(screen.getAllByRole("link")[0]).toHaveAttribute("href", expect.stringContaining("commons"));
  await userEvent.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(close).not.toHaveBeenCalled();
  await userEvent.keyboard("{Escape}");
  expect(close).toHaveBeenCalled();
});

it("hides a photo that cannot load and keeps the menu usable", () => {
  render(<BrasserieMenu venue="bakery" language="zh" close={() => {}} ask={() => {}} />);
  const thumb = screen.getByRole("button", { name: "放大图片：Baguette" });
  fireEvent.error(thumb.querySelector("img")!);
  expect(screen.queryByRole("button", { name: "放大图片：Baguette" })).toBeNull();
  expect(screen.getByRole("button", { name: /^Baguette/ })).toBeVisible();
});
