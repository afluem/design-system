"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "../internal/icon.tsx";
import { Kbd } from "../kbd/kbd.tsx";
import { useShortcut } from "../shortcuts/shortcuts.tsx";

export interface ListSearchProps {
  /** The search in the URL. */
  value: string;
  /** Called 250ms after the last key, at once on Enter, with "" on Escape. */
  onSearch: (value: string) => void;
  /** Names the field and is its placeholder: "Search recipient, subject or message id". */
  label: string;
  /** Milliseconds of rest before searching. */
  delay?: number;
  className?: string;
}

/** The search of a list. `/` focuses it from anywhere on the page. */
export function ListSearch({ value, onSearch, label, delay = 250, className }: ListSearchProps) {
  const [text, setText] = useState(value);
  const input = useRef<HTMLInputElement>(null);
  const sent = useRef(value);
  const search = useRef(onSearch);
  search.current = onSearch;

  useEffect(() => {
    if (value === sent.current.trim()) return;
    sent.current = value;
    setText(value);
  }, [value]);

  useEffect(() => {
    if (text === sent.current) return;
    const timer = setTimeout(() => {
      sent.current = text;
      search.current(text);
    }, delay);
    return () => clearTimeout(timer);
  }, [text, delay]);

  useShortcut({
    keys: "/",
    description: "Search this page",
    group: "Lists",
    run: () => input.current?.focus(),
  });

  const commit = (next: string) => {
    sent.current = next;
    setText(next);
    onSearch(next);
  };

  return (
    <div className={className ? `af-input af-list-search ${className}` : "af-input af-list-search"}>
      <Icon name="search" />
      <input
        ref={input}
        type="search"
        aria-label={label}
        placeholder={label}
        aria-keyshortcuts="/"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Enter") commit(text);
          if (event.key === "Escape" && text) {
            event.preventDefault();
            commit("");
          }
        }}
      />
      <Kbd keys="/" />
    </div>
  );
}
