export interface HighlightProps {
  /** The text a row shows. */
  text: string;
  /** What the person searched; its first match in the text is marked, ignoring case. */
  query?: string;
}

/** Marks where a search matched inside a row's text, so the eye finds why the row is there. */
export function Highlight({ text, query }: HighlightProps) {
  const needle = query?.trim();
  if (!needle) return <>{text}</>;
  const at = text.toLowerCase().indexOf(needle.toLowerCase());
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark className="af-mark">{text.slice(at, at + needle.length)}</mark>
      {text.slice(at + needle.length)}
    </>
  );
}
