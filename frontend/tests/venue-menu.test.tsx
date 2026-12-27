import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { BrasserieMenu, MenuInvitation } from "../components/BrasserieMenu";
import { venueOf, venues, type Venue } from "../lib/venues";

it("offers sentences to say in front of the Christmas stand", async () => {
  const ask = vi.fn();
  render(<BrasserieMenu venue="christmas_market" language="zh" close={() => {}} ask={ask} />);
  await userEvent.click(screen.getByRole("button", { name: /^Vin chaud/ }));
  expect(screen.getByText("热红酒，加肉桂和橙子")).toBeVisible();
  await userEvent.click(screen.getByRole("button", { name: /Je voudrais un vin chaud/ }));
  expect(ask).toHaveBeenLastCalledWith("Je voudrais un vin chaud, s’il vous plaît.");
  await userEvent.click(screen.getByRole("button", { name: "Cadeaux" }));
  await userEvent.click(screen.getByRole("button", { name: /^Bougie parfumée/ }));
  await userEvent.click(screen.getByRole("button", { name: /Je peux la sentir/ }));
  expect(ask).toHaveBeenLastCalledWith("Je peux la sentir ?");
});

it("keeps the restaurant and café menus, and one tab per section", async () => {
  const ask = vi.fn();
  render(<BrasserieMenu venue="cafe" language="zh" close={() => {}} ask={ask} />);
  await userEvent.click(screen.getByRole("button", { name: /^Expresso/ }));
  await userEvent.click(screen.getByRole("button", { name: "问问这一款" }));
  expect(ask.mock.calls[0][0]).toContain("« Expresso »");
  for (const place of Object.values(venues)) {
    expect(Object.keys(place.sections)).toHaveLength(place.tabs.length);
    const items = Object.values(place.sections).flat();
    expect(new Set(items.map((item) => item.name)).size).toBe(items.length);
    if (!place.askLabel)
      for (const item of items) {
        expect(item.lines).toHaveLength(2);
        for (const line of item.lines!) expect(line.every(Boolean) && line.length === 3).toBe(true);
      }
  }
  expect(venueOf("christmas_market")).toBe("christmas_market");
  expect(venueOf("caf") ?? venueOf(undefined)).toBeUndefined();
});

it("invites the learner to look at the stand", async () => {
  const open = vi.fn();
  render(<MenuInvitation venue={"christmas_market" as Venue} open={open} />);
  await userEvent.click(screen.getByRole("button", { name: /Regarder le stand/ }));
  expect(open).toHaveBeenCalled();
});

it("shows units, and no price for words that only describe a haircut", async () => {
  const { unmount } = render(
    <BrasserieMenu venue="market" language="zh" close={() => {}} ask={() => {}} />,
  );
  expect(screen.getByRole("button", { name: /^Bananes/ })).toHaveTextContent("2 €le kilo");
  unmount();
  render(<BrasserieMenu venue="hairdresser" language="zh" close={() => {}} ask={() => {}} />);
  await userEvent.click(screen.getByRole("button", { name: "Dire" }));
  const ends = screen.getByRole("button", { name: /Les pointes/ });
  expect(ends).not.toHaveTextContent("€");
  expect(ends).not.toHaveTextContent("Offerte");
});
