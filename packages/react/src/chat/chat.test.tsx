import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  Journey,
  JourneyAdd,
  JourneyBranch,
  JourneyExit,
  JourneyNode,
  JourneyPath,
} from "../journey/journey.tsx";
import { PanelRow } from "../panel/panel.tsx";
import { RubberStamp } from "../rubber-stamp/rubber-stamp.tsx";
import { Timeline } from "../timeline/timeline.tsx";
import { FileAttachment, Message, Proposal, Readout } from "./chat.tsx";
import { Composer } from "./composer.tsx";

describe("Message", () => {
  it("names who wrote it once, agent or person", () => {
    const { rerender } = render(
      <Message from="agent" time="14:02">
        <p>I read the file before drafting anything.</p>
      </Message>,
    );
    expect(screen.getByRole("article").textContent).toBe(
      "Agent14:02I read the file before drafting anything.",
    );
    rerender(
      <Message from="Ana Souza" time="14:02">
        <p>These are the trial sign-ups.</p>
      </Message>,
    );
    expect(screen.getAllByText("Ana Souza")).toHaveLength(1);
  });
});

describe("Readout and Proposal", () => {
  it("says in words what was ready, checked or left out", () => {
    render(
      <Readout
        items={[
          { id: "a", tone: "ok", title: "1,225 contacts ready" },
          { id: "b", tone: "fail", title: "3 invalid addresses", detail: "Excluded." },
        ]}
      />,
    );
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Ready: 1,225 contacts ready",
      "Left out: 3 invalid addressesExcluded.",
    ]);
  });

  it("lists the steps in order under a title, with what still needs a person", () => {
    render(
      <Proposal
        title="Welcome series"
        summary="3 emails over 7 days"
        steps={[
          { id: "1", kind: "Trigger", text: "Imported from a file" },
          { id: "2", kind: "Send", text: "Welcome to Acme", state: "Draft" },
        ]}
        note="3 emails need approval"
      />,
    );
    expect(screen.getByRole("heading", { level: 3, name: "Welcome series" })).toBeTruthy();
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "TriggerImported from a file",
      "SendWelcome to AcmeDraft",
    ]);
    expect(screen.getByText("3 emails need approval")).toBeTruthy();
  });

  it("shows a file with its name and size", () => {
    render(<FileAttachment name="trial-signups-nov.csv" detail="1,240 rows, 6 columns, 84 KB" />);
    expect(screen.getByText("trial-signups-nov.csv").tagName).toBe("B");
  });
});

describe("Composer", () => {
  const setup = (value: string) => {
    const onSend = vi.fn();
    render(
      <Composer label="Message the agent" value={value} onValueChange={() => {}} onSend={onSend} />,
    );
    return { onSend, field: screen.getByRole("textbox", { name: "Message the agent" }) };
  };

  it("sends the trimmed text on Enter and keeps Shift+Enter for a new line", () => {
    const { onSend, field } = setup("  Make the first wait 2 days  ");
    fireEvent.keyDown(field, { key: "Enter", shiftKey: true });
    expect(onSend).not.toHaveBeenCalled();
    fireEvent.keyDown(field, { key: "Enter" });
    expect(onSend).toHaveBeenCalledWith("Make the first wait 2 days");
  });

  it("sends nothing when there is nothing to send, and not while composing", () => {
    const empty = setup("   ");
    fireEvent.keyDown(empty.field, { key: "Enter" });
    expect(empty.onSend).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Send" }).hasAttribute("disabled")).toBe(true);
  });

  it("does not send on the Enter that confirms an IME composition", () => {
    const onSend = vi.fn();
    render(<Composer label="Ask" value="こんにちは" onValueChange={() => {}} onSend={onSend} />);
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Ask" }), {
      key: "Enter",
      isComposing: true,
    });
    expect(onSend).not.toHaveBeenCalled();
  });
});

describe("Journey", () => {
  it("makes a node one button that says whether it is selected", () => {
    const onSelect = vi.fn();
    render(
      <Journey label="Welcome series">
        <JourneyNode
          kind="Send"
          by="agent"
          title="Welcome to Acme"
          detail="Version 3"
          facts={[
            { value: "1,225", label: "sent" },
            { value: "612", label: "here now", here: true },
          ]}
          selected
          onSelect={onSelect}
        />
      </Journey>,
    );
    expect(screen.getByRole("region", { name: "Welcome series" })).toBeTruthy();
    const node = screen.getByRole("button", { name: "Welcome to Acme" });
    expect(node.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(node);
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(screen.getByText("here now").className).toBe("af-node-here");
  });

  it("labels each path of a branch and names the add button", () => {
    render(
      <JourneyBranch>
        <JourneyPath label="Yes, 188">
          <JourneyExit label="Leave the series" count="188" />
        </JourneyPath>
        <JourneyPath label="No, 425">
          <JourneyAdd />
        </JourneyPath>
      </JourneyBranch>,
    );
    expect(screen.getByText("Yes, 188").className).toBe("af-tag af-branch-label");
    expect(screen.getByText("Leave the series").textContent).toBe("Leave the series188");
    expect(screen.getByRole("button", { name: "Add a step" })).toBeTruthy();
  });
});

describe("RubberStamp, Timeline and PanelRow", () => {
  it("stamps a verdict with the code it is about", () => {
    render(
      <RubberStamp tone="ok" size="sm" code="v3">
        Approved
      </RubberStamp>,
    );
    expect(screen.getByText("Approved").className).toBe("af-rubber af-rubber--ok af-rubber--sm");
    expect(screen.getByText("v3").tagName).toBe("CODE");
  });

  it("puts a person in place of the status mark in a history of who did what", () => {
    const { container } = render(
      <Timeline
        flush
        items={[{ id: "1", lead: <i data-testid="who" />, title: "Approved and started it" }]}
      />,
    );
    expect(container.querySelector("ol")?.className).toBe("af-timeline af-timeline--flush");
    expect(screen.getByTestId("who")).toBeTruthy();
    expect(container.querySelector(".af-timeline-mark")).toBeNull();
  });

  it("adds a quieter line under the label of a row", () => {
    render(
      <PanelRow label="Journey" note="Welcome series">
        Draft
      </PanelRow>,
    );
    expect(screen.getByText("Welcome series").className).toBe("af-panel-note");
  });
});
