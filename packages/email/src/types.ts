export type BlockKind =
  | "logo"
  | "bar"
  | "heading"
  | "text"
  | "image"
  | "button"
  | "columns"
  | "item"
  | "date";

export interface EmailBlock {
  /** Keeps the block's place between edits; the API's block id. */
  id?: string;
  /** What the block is; two `columns` blocks in a row share one line. */
  kind: BlockKind;
  /** The bold first line of an item or a column, or the alt text of an image. */
  title?: string;
  /** The text, with merge fields such as {first_name} left as written. */
  text?: string;
  /** Where a button, an image or a column title links to. */
  href?: string;
  /** The image file, served from the sending domain; without it the image is a placeholder. */
  src?: string;
}

export type EmailFont = "system" | "helvetica" | "georgia" | "ibm_plex_sans";

export interface EmailBrand {
  /** The name readers know: "Acme". The logo's alt text, and the logo itself without a file. */
  name: string;
  /** The logo's URL on the sending domain, PNG or JPG, drawn 32px high. */
  logo?: string;
  /** The brand color as #rrggbb: the bar and the buttons. */
  color: string;
  /** The typeface; each one falls back through a stack every client has. */
  font: EmailFont;
  /** The postal address every footer carries. */
  postalAddress: string;
}
