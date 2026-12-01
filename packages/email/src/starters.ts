import type { EmailBlock } from "./types.ts";

export type StarterId =
  | "product-update"
  | "announcement"
  | "digest"
  | "offer"
  | "event-invite"
  | "letter"
  | "welcome"
  | "changelog"
  | "blank";

export interface Starter {
  id: StarterId;
  /** The template's name: "Product update". */
  label: string;
  /** What it is for, in one line. */
  hint: string;
  /** The subject it starts with. */
  subject: string;
  /** The inbox preview it starts with. */
  preview: string;
  /** The blocks it starts with, filled with sample text to write over. */
  blocks: EmailBlock[];
}

const SITE = "https://example.net";

export const STARTERS: Starter[] = [
  {
    id: "product-update",
    label: "Product update",
    hint: "What shipped, one block per change",
    subject: "What's new in Acme this month",
    preview: "Scheduled sends, a faster editor and two fixes.",
    blocks: [
      { kind: "logo" },
      { kind: "heading", text: "What's new this month" },
      {
        kind: "text",
        text: "Hi {first_name}, here is what shipped in Acme since the last update.",
      },
      {
        kind: "item",
        title: "Scheduled sends",
        text: "Pick a day and a time, and the newsletter goes out on its own.",
        href: `${SITE}/changelog/scheduled-sends`,
      },
      {
        kind: "item",
        title: "A faster editor",
        text: "Long emails open in half the time and keep your place.",
      },
      {
        kind: "item",
        title: "Two fixes",
        text: "Images keep their size on mobile, and preview text no longer repeats.",
      },
    ],
  },
  {
    id: "announcement",
    label: "Announcement",
    hint: "One big piece of news and one button",
    subject: "Acme now runs in Europe",
    preview: "Your data can stay in Frankfurt from today.",
    blocks: [
      { kind: "bar" },
      { kind: "image", title: "The Frankfurt region on a map" },
      { kind: "heading", text: "Acme now runs in Europe" },
      {
        kind: "text",
        text: "From today, a new workspace can keep its contacts and messages in Frankfurt.",
      },
      { kind: "text", text: "Existing workspaces can move in one step, with no downtime." },
      { kind: "button", text: "Read how to move", href: `${SITE}/eu` },
    ],
  },
  {
    id: "digest",
    label: "Digest",
    hint: "A roundup of links or posts in two columns",
    subject: "Four reads from the Acme blog",
    preview: "Warming up a new domain, list hygiene and more.",
    blocks: [
      { kind: "logo" },
      { kind: "heading", text: "This month on the blog" },
      {
        kind: "columns",
        title: "Warming up a new domain",
        text: "How many emails to send each day in the first month.",
        href: `${SITE}/blog/warm-up`,
      },
      {
        kind: "columns",
        title: "List hygiene",
        text: "Which contacts to stop emailing, and when.",
        href: `${SITE}/blog/list-hygiene`,
      },
      {
        kind: "columns",
        title: "Reading a bounce",
        text: "What the SMTP reply codes tell you.",
        href: `${SITE}/blog/bounces`,
      },
      {
        kind: "columns",
        title: "Plain text still matters",
        text: "Why every email carries a text part.",
        href: `${SITE}/blog/plain-text`,
      },
    ],
  },
  {
    id: "offer",
    label: "Offer",
    hint: "A discount with an end date and a code",
    subject: "20% off the annual plan, until Friday",
    preview: "Use code YEAR20 at checkout.",
    blocks: [
      { kind: "logo" },
      { kind: "heading", text: "20% off the annual plan" },
      {
        kind: "text",
        text: "Switch to yearly billing before Friday and keep the price for a year.",
      },
      { kind: "image", title: "The annual plan, with the discount" },
      { kind: "button", text: "Use code YEAR20", href: `${SITE}/billing?code=YEAR20` },
      { kind: "text", text: "The offer ends on Friday at 23:59 UTC." },
    ],
  },
  {
    id: "event-invite",
    label: "Event invite",
    hint: "Date, place or link, and a calendar file",
    subject: "You're invited: Deliverability office hours",
    preview: "Thursday at 15:00 UTC, online.",
    blocks: [
      { kind: "logo" },
      { kind: "date", text: "Thursday, 15:00 UTC, online" },
      { kind: "heading", text: "Deliverability office hours" },
      {
        kind: "text",
        text: "Bring a question about your domain, your lists or your bounces. Marina Duarte answers live.",
      },
      { kind: "image", title: "Marina Duarte at last month's session" },
      { kind: "button", text: "Add to calendar", href: `${SITE}/events/office-hours.ics` },
    ],
  },
  {
    id: "letter",
    label: "Letter",
    hint: "Plain text from a person, reads like a reply",
    subject: "A note from our support lead",
    preview: "What we learned from your questions this year.",
    blocks: [
      { kind: "text", text: "Hi {first_name}," },
      {
        kind: "text",
        text: "This year you sent us 4,120 questions. I read a sample of them every week.",
      },
      {
        kind: "text",
        text: "Most were about domains, so the setup guide now walks you through DNS step by step.",
      },
      {
        kind: "text",
        text: "The second most common was about bounces. The report now says why each one bounced.",
      },
      {
        kind: "text",
        text: "If something still slows you down, reply to this email. It comes to me.",
      },
      { kind: "text", text: "Thank you for writing to us." },
      { kind: "text", text: "Rafael Nunes" },
      { kind: "text", text: "Support lead, Acme" },
    ],
  },
  {
    id: "welcome",
    label: "Welcome",
    hint: "For new contacts on a topic, sent once",
    subject: "Welcome to Acme, {first_name}",
    preview: "Your first newsletter is five minutes away.",
    blocks: [
      { kind: "logo" },
      { kind: "heading", text: "Welcome, {first_name}" },
      { kind: "text", text: "You now get the product updates, about once a month." },
      { kind: "text", text: "Each one says what changed and links to the details." },
      { kind: "image", title: "The Acme dashboard" },
      { kind: "button", text: "Open Acme", href: `${SITE}/app` },
    ],
  },
  {
    id: "changelog",
    label: "Changelog",
    hint: "Dated entries, written from your release notes",
    subject: "Acme changelog, November",
    preview: "Two releases this month.",
    blocks: [
      { kind: "logo" },
      { kind: "heading", text: "November 24" },
      { kind: "text", text: "Topics: a contact can choose which newsletters they get." },
      { kind: "text", text: "The unsubscribe page now lists every topic." },
      { kind: "heading", text: "November 10" },
      { kind: "text", text: "Reports compare each newsletter with your last 10." },
      { kind: "text", text: "Bounces show the reply from the receiving server." },
    ],
  },
  {
    id: "blank",
    label: "Blank",
    hint: "Your logo and footer, nothing else",
    subject: "",
    preview: "",
    blocks: [{ kind: "logo" }],
  },
];
