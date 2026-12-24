import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Composer } from "../components/Composer";

it("keeps live and finalized speech in a single composer without redundant cards", () => {
  const props = {
    language: "en" as const, input: "", transcript: null, disabled: false,
    listening: true, sttReady: true, error: "",
    onChange: vi.fn(), onRecord: vi.fn(), onSend: vi.fn(), onDiscard: vi.fn(),
  };
  const { rerender, container } = render(<Composer {...props} liveText="Je voudrais" />);
  const field = screen.getByRole("textbox", { name: "Message" });
  expect(field).toHaveValue("Je voudrais");
  expect(field).toHaveAttribute("readonly");
  expect(screen.queryByText("Live transcript")).not.toBeInTheDocument();
  expect(container.querySelector(".recording-status")).toBeNull();
  expect(container.querySelector(".transcript-review")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Stop recording" }));
  expect(props.onRecord).toHaveBeenCalledOnce();

  rerender(<Composer {...props} listening={false} transcribing disabled liveText="Je voudrais un café" />);
  expect(screen.getByRole("textbox")).toBe(field);
  expect(field).toHaveValue("Je voudrais un café");
  expect(screen.getByRole("button", { name: "Transcribing" })).toBeDisabled();
  expect(container.querySelector(".transcription-status")).toBeNull();

  rerender(<Composer {...props} listening={false} input="Je voudrais un café."
    transcript={{ id: "t1", original_text: "Je voudrais un café." }} />);
  expect(screen.getByRole("textbox", { name: "Edit transcript" })).toBe(field);
  expect(field).not.toHaveAttribute("readonly");
  expect(field).toHaveValue("Je voudrais un café.");
  fireEvent.change(field, { target: { value: "Je voudrais un thé." } });
  expect(props.onChange).toHaveBeenCalledWith("Je voudrais un thé.");
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
  expect(props.onSend).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole("button", { name: "Discard draft" }));
  expect(props.onDiscard).toHaveBeenCalledOnce();
  expect(container.querySelector(".transcript-review")).toBeNull();
});

it("retains actionable recording and request errors", () => {
  render(<Composer language="en" input="" transcript={null} disabled={false}
    listening={false} sttReady error="Recording failed."
    onChange={vi.fn()} onRecord={vi.fn()} onSend={vi.fn()} onDiscard={vi.fn()} />);
  expect(screen.getByRole("alert")).toHaveTextContent("Recording failed.");
});
