import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { AccountSection } from "../components/AccountSection";

it("clears this account's browser data even though the reply removes its cookie", async () => {
  const id = "0123456789abcdef01234567";
  document.cookie = `parlons_user=${id}; path=/`;
  localStorage.setItem(`parlons-learning:${id}`, "notes");
  localStorage.setItem("parlons-language", "zh");
  const remove = vi.fn(async () => {
    document.cookie = "parlons_user=; path=/; max-age=0";
  });
  const user = userEvent.setup();
  render(
    <AccountSection
      language="zh"
      load={async () => ({ username: "lin", usage: { used: 3, limit: 150 } })}
      onDelete={remove}
      describeError={(message) => message}
    />,
  );
  expect(await screen.findByText("lin")).toBeInTheDocument();
  await user.type(screen.getByLabelText("输入密码确认"), "motdepasse1");
  await user.click(screen.getByRole("button", { name: "永久删除" }));
  await waitFor(() =>
    expect(localStorage.getItem(`parlons-learning:${id}`)).toBeNull(),
  );
  expect(remove).toHaveBeenCalledWith("motdepasse1");
  expect(localStorage.getItem("parlons-language")).toBe("zh");
});
