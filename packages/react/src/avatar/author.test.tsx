import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Message } from "../chat/chat.tsx";
import { AuthorShare, ChangeNote } from "../template-editor/template-editor.tsx";
import { AuthorAvatar, authorName, isAgent } from "./author.tsx";
import { Identity } from "./identity.tsx";

const claude = { agent: "Claude Code, Ana Souza" };

describe("Author", () => {
  it("names an agent connection by its client and the person who connected it", () => {
    expect(authorName(claude)).toBe("Claude Code, Ana Souza");
    expect(authorName("agent")).toBe("Agent");
    expect(authorName("Tiago Ferraz")).toBe("Tiago Ferraz");
    expect(isAgent(claude)).toBe(true);
    expect(isAgent("agent")).toBe(true);
    expect(isAgent("Tiago Ferraz")).toBe(false);
  });

  it("draws a connection as a square named for it and a person as a circle", () => {
    const { container, rerender } = render(<AuthorAvatar by={claude} />);
    expect(screen.getByRole("img", { name: "Claude Code, Ana Souza" })).toBeTruthy();
    expect(container.querySelector(".af-avatar--agent")).not.toBeNull();
    rerender(<AuthorAvatar by="Tiago Ferraz" />);
    expect(container.querySelector(".af-avatar--person")).not.toBeNull();
  });

  it("writes the connection's name where the author is written", () => {
    render(
      <>
        <Message from={claude} time="14:02">
          <p>I set a fallback for first_name.</p>
        </Message>
        <ChangeNote by={claude} summary="changed the subject, 14:21" before="Hi" after="Hello" />
        <AuthorShare
          parts={[
            { by: claude, blocks: 5 },
            { by: "Ana Souza", blocks: 2 },
          ]}
        />
      </>,
    );
    expect(screen.getByRole("article").textContent).toContain("Claude Code, Ana Souza14:02");
    expect(screen.getByRole("note").textContent).toContain("Claude Code, Ana Souza changed");
    expect(screen.getByText("Claude Code, Ana Souza, 5 blocks")).toBeTruthy();
  });

  it("lists an agent connection with a square avatar", () => {
    const { container } = render(
      <Identity kind="agent" name="Claude Code, Ana Souza" detail="Connected 2026-11-12" />,
    );
    expect(container.querySelector(".af-avatar--agent")).not.toBeNull();
    expect(container.textContent).toBe("Claude Code, Ana SouzaConnected 2026-11-12");
  });
});
