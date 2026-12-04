"use client";

import type * as React from "react";
import { Fragment } from "react";
import { cx } from "../internal/cx.ts";
import { useLink } from "../link/link.tsx";

export interface Tab {
  id: string;
  label: React.ReactNode;
  href: string;
  /** Shown beside the label; hidden at 0. */
  count?: number;
  /** Colors the count when what it counts needs attention: failing senders, threats. */
  tone?: "warn" | "fail";
}

export interface TabsProps extends Omit<React.ComponentProps<"nav">, "children"> {
  /** Names the set for assistive technology: "Message", "Domain". */
  label: string;
  tabs: Tab[];
  /** The tab shown now. */
  current: string;
}

/** The parts of one record, each with its own URL: tabs are links, not buttons. */
export function Tabs({ label, tabs, current, className, ...rest }: TabsProps) {
  const link = useLink();
  return (
    <nav {...rest} className={cx("af-tabs", className)} aria-label={label}>
      {tabs.map((tab) => (
        <Fragment key={tab.id}>
          {link({
            href: tab.href,
            "aria-current": tab.id === current ? "page" : undefined,
            children: (
              <>
                {tab.label}
                {tab.count ? (
                  <span className="af-count" data-tone={tab.tone}>
                    {tab.count}
                  </span>
                ) : null}
              </>
            ),
          })}
        </Fragment>
      ))}
    </nav>
  );
}
