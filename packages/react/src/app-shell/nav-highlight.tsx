"use client";

import { useEffect, useRef } from "react";

function linkOf(target: EventTarget | null, nav: HTMLElement): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  const link = target.closest<HTMLElement>("a");
  return link && nav.contains(link) ? link : null;
}

/** One fill shared by the links of a nav: it glides to the link under the pointer or holding keyboard focus. */
export function NavHighlight() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const highlight = ref.current;
    const nav = highlight?.parentElement;
    if (!highlight || !nav) return;

    let hovered: HTMLElement | null = null;
    let focused: HTMLElement | null = null;

    const place = () => {
      const link = hovered ?? focused;
      if (!link) {
        delete highlight.dataset.visible;
        return;
      }
      const from = nav.getBoundingClientRect();
      const to = link.getBoundingClientRect();
      const x = to.left - from.left - nav.clientLeft + nav.scrollLeft;
      const y = to.top - from.top - nav.clientTop + nav.scrollTop;
      const appearing = highlight.dataset.visible === undefined;
      if (appearing) highlight.style.transitionProperty = "background-color";
      highlight.style.translate = `${x}px ${y}px`;
      highlight.style.width = `${to.width}px`;
      highlight.style.height = `${to.height}px`;
      if (appearing) {
        highlight.getBoundingClientRect();
        highlight.style.transitionProperty = "";
      }
      highlight.dataset.visible = "";
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const link = linkOf(event.target, nav);
      if (link === hovered) return;
      hovered = link;
      place();
    };
    const onPointerLeave = () => {
      hovered = null;
      place();
    };
    const onFocusIn = (event: FocusEvent) => {
      const link = linkOf(event.target, nav);
      focused = link?.matches(":focus-visible") ? link : null;
      place();
    };
    const onFocusOut = () => {
      focused = null;
      place();
    };

    nav.addEventListener("pointerover", onPointerOver);
    nav.addEventListener("pointerleave", onPointerLeave);
    nav.addEventListener("focusin", onFocusIn);
    nav.addEventListener("focusout", onFocusOut);
    return () => {
      nav.removeEventListener("pointerover", onPointerOver);
      nav.removeEventListener("pointerleave", onPointerLeave);
      nav.removeEventListener("focusin", onFocusIn);
      nav.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return <span ref={ref} className="af-nav-highlight" aria-hidden="true" />;
}
