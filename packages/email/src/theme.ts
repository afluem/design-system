import { tokens } from "@afluem/tokens";
import type { EmailFont } from "./types.ts";

const { email } = tokens.base;

export const COLOR = email.color;
export const SIZE = email.size;
export const TEXT = email.text;
export const SPACE = tokens.base.space;
export const RADIUS = tokens.base.radius;

export const FONT_STACK: Record<EmailFont, string> = {
  system: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  helvetica: "Helvetica, Arial, sans-serif",
  georgia: "Georgia, 'Times New Roman', serif",
  ibm_plex_sans: "'IBM Plex Sans', Helvetica, Arial, sans-serif",
};

const luminance = (hex: string) => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a: string, b: string) => {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** The text color for a fill in the brand color: paper or ink, whichever contrasts more. */
export const textOn = (fill: string) =>
  contrast(COLOR.paper, fill) >= contrast(COLOR.ink, fill) ? COLOR.paper : COLOR.ink;
