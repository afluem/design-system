import {
  type EmailBrand,
  Newsletter,
  type RenderedEmail,
  renderNewsletter,
  STARTERS,
  type StarterId,
} from "@afluem/email";
import { useEffect, useRef, useState } from "react";

const BRAND: EmailBrand = {
  name: "Acme",
  color: "#2451b3",
  font: "helvetica",
  postalAddress: "100 Example Street, Springfield",
};

export default {
  title: "Email/Newsletter",
  component: Newsletter,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The starter templates of `@afluem/email`, rendered by React Email to the HTML that is sent, each in its own frame. The email is one light page in every theme: the neutrals are the `email` tokens, the color, typeface, logo and address are the workspace brand. Every email ends in the footer with the postal address, the topic, unsubscribe and choose topics.",
      },
    },
  },
};

function EmailFrame({ email, title }: { email: RenderedEmail; title: string }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);
  useEffect(() => {
    const frame = ref.current;
    if (!frame) return;
    const fit = () => {
      const page = frame.contentDocument?.documentElement;
      if (page && frame.contentDocument?.body?.childElementCount) setHeight(page.offsetHeight);
    };
    frame.addEventListener("load", fit);
    fit();
    return () => frame.removeEventListener("load", fit);
  }, []);
  return (
    <iframe
      ref={ref}
      title={title}
      srcDoc={email.html}
      style={{ display: "block", width: "100%", maxWidth: 664, height, border: 0 }}
    />
  );
}

const render = (id: StarterId) => {
  const starter = STARTERS.find((s) => s.id === id);
  if (!starter) throw new Error(`no starter ${id}`);
  return renderNewsletter({
    subject: starter.subject || starter.label,
    preview: starter.preview,
    brand: BRAND,
    blocks: starter.blocks,
    topic: "Product updates",
    unsubscribeHref: "https://example.net/unsubscribe",
    preferencesHref: "https://example.net/topics",
  });
};

type Loaded = { loaded: { email: RenderedEmail } };

const story = (id: StarterId, description: string) => ({
  loaders: [async () => ({ email: await render(id) })],
  render: (_: unknown, { loaded }: Loaded) => (
    <EmailFrame email={loaded.email} title={STARTERS.find((s) => s.id === id)?.label ?? id} />
  ),
  parameters: { docs: { description: { story: description } } },
});

export const ProductUpdate = story(
  "product-update",
  "One item per change: a bold title that links to it, then one or two lines.",
);
export const Announcement = story(
  "announcement",
  "The bar in the brand color, an image, the news and one button. Without a file the image is a placeholder named by its alt text.",
);
export const Digest = story(
  "digest",
  "Two `columns` blocks in a row share one line; on a phone they stay side by side at half the width.",
);
export const Offer = story("offer", "The code is on the button and the end date in the last line.");
export const EventInvite = story(
  "event-invite",
  "The date first, in the small muted style, then the title and the calendar file.",
);
export const Letter = story(
  "letter",
  "Text only, no logo: it reads like an email from a person, signed at the end.",
);
export const Welcome = story("welcome", "Sent once to a new contact on a topic.");
export const Changelog = story(
  "changelog",
  "A heading per date; the first heading is the h1, the rest are h2.",
);
export const Blank = story("blank", "The logo and the footer.");

export const PlainText = {
  loaders: [async () => ({ email: await render("product-update") })],
  render: (_: unknown, { loaded }: Loaded) => (
    <div className="af-code" style={{ maxWidth: 664 }}>
      <pre style={{ whiteSpace: "pre-wrap" }}>{loaded.email.text}</pre>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "The text part, written from the same blocks by `renderNewsletter`: headings in capitals, a link after its words, the footer last.",
      },
    },
  },
};
