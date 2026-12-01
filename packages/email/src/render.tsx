import { render } from "react-email";
import { Newsletter, type NewsletterProps } from "./newsletter.tsx";

export interface RenderedEmail {
  /** The HTML part. */
  html: string;
  /** The plain text part, written from the same blocks. */
  text: string;
}

/** The two parts of a newsletter, as the approval stores them and the sender sends them. */
export async function renderNewsletter(props: NewsletterProps): Promise<RenderedEmail> {
  const email = <Newsletter {...props} />;
  const [html, text] = await Promise.all([render(email), render(email, { plainText: true })]);
  return { html, text };
}
