"use client";

import type * as React from "react";
import { useEffect, useRef, useState } from "react";
import { cx } from "../internal/cx.ts";
import { Icon } from "../internal/icon.tsx";
import { useLink } from "../link/link.tsx";

export interface PageHeaderProps extends Omit<React.ComponentProps<"header">, "title"> {
  /** The one title of the page: its h1. */
  title: React.ReactNode;
  /** The area the page belongs to, as an eyebrow: "Infrastructure", "Settings". Never a host: the eyebrow is uppercase. */
  crumbs?: React.ReactNode;
  /** How many records the page lists, beside the title. */
  count?: React.ReactNode;
  /** Sets the title in mono: a domain, a URL, an event name, an id. */
  mono?: boolean;
  /** One line under the title. */
  description?: React.ReactNode;
  /** Buttons at the right, the primary one last. */
  actions?: React.ReactNode;
  /** The list this record belongs to, as a link above the title: `{ label: "Domains", href: "/domains" }`. Replaces the eyebrow on a record's page. */
  back?: { label: React.ReactNode; href: string };
  /** The record's state beside the title: a `Status`. */
  status?: React.ReactNode;
  /** Keeps a thin bar with the title, the status and `stickyAction` once the header scrolls away. */
  sticky?: boolean;
  /** The one action the sticky bar repeats: the page's primary button. */
  stickyAction?: React.ReactNode;
}

function StickyBar({
  target,
  title,
  mono,
  status,
  action,
}: {
  target: React.RefObject<HTMLElement | null>;
  title: React.ReactNode;
  mono: boolean;
  status?: React.ReactNode;
  action?: React.ReactNode;
}) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = target.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setShown(entry ? !entry.isIntersecting : false),
      {
        rootMargin: "-48px 0px 0px 0px",
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return (
    <div
      className="af-sticky-head"
      data-visible={shown || undefined}
      aria-hidden="true"
      inert={!shown}
    >
      <div>
        <b className={mono ? "af-mono" : undefined}>{title}</b>
        {status}
        <span className="af-sticky-head-gap" />
        {action}
      </div>
    </div>
  );
}

/** Opens the content panel: where the page is, its title, and what can be done on it. */
export function PageHeader({
  title,
  crumbs,
  count,
  mono = false,
  description,
  actions,
  back,
  status,
  sticky = false,
  stickyAction,
  className,
  ...rest
}: PageHeaderProps) {
  const link = useLink();
  const heading = useRef<HTMLHeadingElement>(null);
  return (
    <>
      {sticky ? (
        <StickyBar
          target={heading}
          title={title}
          mono={mono}
          status={status}
          action={stickyAction}
        />
      ) : null}
      <header {...rest} className={cx("af-page-header", className)}>
        <div>
          {back
            ? link({
                href: back.href,
                className: "af-page-back",
                children: (
                  <>
                    <Icon name="chevronLeft" size={16} />
                    {back.label}
                  </>
                ),
              })
            : null}
          {crumbs && !back ? <div className="af-eyebrow af-crumbs">{crumbs}</div> : null}
          <h1 ref={heading} className={mono ? "af-mono" : undefined}>
            {title}
            {count === undefined ? null : (
              <>
                {" "}
                <span className="af-mono af-muted">{count}</span>
              </>
            )}
            {status ? <span className="af-page-header-status">{status}</span> : null}
          </h1>
          {description ? <p>{description}</p> : null}
        </div>
        {actions ? <div className="af-page-header-actions">{actions}</div> : null}
      </header>
    </>
  );
}
