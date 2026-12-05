import { PATHS } from "../lib.js";

export function Ico({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: the fixed icon paths of stories/lib.js
      dangerouslySetInnerHTML={{ __html: (PATHS as Record<string, string>)[name] ?? "" }}
    />
  );
}
