import { expect, test } from "vitest";
import { renderNewsletter } from "./render.tsx";
import { STARTERS } from "./starters.ts";
import { contrast, textOn } from "./theme.ts";
import type { EmailBlock, EmailBrand } from "./types.ts";

const BRAND: EmailBrand = {
  name: "Acme",
  color: "#2451b3",
  font: "helvetica",
  postalAddress: "100 Example Street, Springfield",
};

const props = (blocks: EmailBlock[], brand: EmailBrand = BRAND) => ({
  subject: "November product update",
  preview: "Scheduled sends and a faster editor.",
  brand,
  blocks,
  topic: "Product updates",
  unsubscribeHref: "https://example.net/u/abc",
  preferencesHref: "https://example.net/p/abc",
});

test("the HTML names its language and subject, hides the preview and ends in the footer", async () => {
  const { html } = await renderNewsletter(props([{ kind: "text", text: "Hi {first_name}" }]));
  expect(html).toContain('lang="en"');
  expect(html.match(/<title>[^<]*<\/title>/g)).toEqual(["<title>November product update</title>"]);
  expect(html).not.toContain("<!-- -->");
  expect(html).toContain("Scheduled sends and a faster editor.");
  expect(html).toContain("Hi {first_name}");
  expect(html).toContain("Acme, 100 Example Street, Springfield");
  expect(html).toContain('href="https://example.net/u/abc"');
  expect(html).toContain('href="https://example.net/p/abc"');
  expect(html).not.toContain("<svg");
});

test("the plain text part carries the blocks, the button link and the footer", async () => {
  const { text } = await renderNewsletter(
    props([
      { kind: "heading", text: "What's new" },
      { kind: "button", text: "Read more", href: "https://example.net/changelog" },
    ]),
  );
  expect(text).toContain("WHAT'S NEW");
  expect(text).toContain("Read more");
  expect(text).toContain("https://example.net/changelog");
  expect(text).toContain("You get this because you subscribed to Product updates.");
  expect(text).not.toContain("<");
});

test("the first heading is the h1 and the rest are h2", async () => {
  const { html } = await renderNewsletter(
    props([
      { kind: "heading", text: "One" },
      { kind: "heading", text: "Two" },
    ]),
  );
  expect(html).toMatch(/<h1[^>]*font-weight:700[^>]*>One<\/h1>/);
  expect(html).toMatch(/<h2[^>]*font-weight:700[^>]*>Two<\/h2>/);
});

test("two columns in a row share one line", async () => {
  const { html } = await renderNewsletter(
    props([
      { kind: "columns", title: "First post", text: "One" },
      { kind: "columns", title: "Second post", text: "Two" },
      { kind: "columns", title: "Third post", text: "Three" },
    ]),
  );
  const rows = html.match(/<tr[^>]*>(?:(?!<\/tr>).)*<\/tr>/gs) ?? [];
  expect(rows.some((row) => row.includes("First post") && row.includes("Second post"))).toBe(true);
  expect(rows.some((row) => row.includes("Second post") && row.includes("Third post"))).toBe(false);
});

test("an image without a file is a placeholder named by its alt text", async () => {
  const { html } = await renderNewsletter(
    props([
      { kind: "image", title: "The dashboard" },
      { kind: "image", title: "The editor", src: "https://example.net/editor.png" },
    ]),
  );
  expect(html).toContain(">The dashboard<");
  expect(html).toMatch(/<img[^>]*alt="The editor"[^>]*src="https:\/\/example.net\/editor.png"/);
});

test("the logo is the image on the sending domain, or the name without one", async () => {
  const named = await renderNewsletter(props([{ kind: "logo" }]));
  expect(named.html).not.toContain("<img");
  const logo = await renderNewsletter(
    props([{ kind: "logo" }], { ...BRAND, logo: "https://example.net/logo.png" }),
  );
  expect(logo.html).toMatch(/<img[^>]*alt="Acme"[^>]*height="32px"/);
});

test("the button text takes paper or ink, whichever contrasts more with the brand color", () => {
  expect(textOn("#2451b3")).toBe("#ffffff");
  expect(textOn("#f5c518")).toBe("#1f2328");
  for (const color of ["#2451b3", "#f5c518", "#d7352d", "#1b9247", "#000000", "#ffffff"]) {
    const other = textOn(color) === "#ffffff" ? "#1f2328" : "#ffffff";
    expect(contrast(textOn(color), color)).toBeGreaterThanOrEqual(contrast(other, color));
  }
});

test("text is escaped and merge fields stay as written", async () => {
  const { html } = await renderNewsletter(props([{ kind: "text", text: "<b>{first_name}</b>" }]));
  expect(html).toContain("&lt;b&gt;{first_name}&lt;/b&gt;");
});

test("every starter renders under 102 KB with no SVG", async () => {
  for (const starter of STARTERS) {
    const { html, text } = await renderNewsletter({
      ...props(starter.blocks),
      subject: starter.subject || starter.label,
    });
    expect(new TextEncoder().encode(html).length).toBeLessThan(102 * 1024);
    expect(html).not.toContain("<svg");
    expect(text.length).toBeGreaterThan(0);
  }
});
