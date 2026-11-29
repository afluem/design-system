"use client";

import type * as React from "react";
import { createContext, useContext } from "react";

export type LinkProps = React.ComponentProps<"a"> & { href: string };

export type RenderLink = (props: LinkProps) => React.ReactElement;

const defaultLink: RenderLink = (props) => <a {...props} />;

const LinkContext = createContext<RenderLink>(defaultLink);

export interface LinkProviderProps {
  /** Your router's link: `(props) => <Link {...props} />`. */
  render: RenderLink;
  children: React.ReactNode;
}

/**
 * Sets the link every component renders: rows, sort headers, pages and the sidebar.
 * Without it they render `<a>`, a full page load in a client-routed app.
 */
export function LinkProvider({ render, children }: LinkProviderProps) {
  return <LinkContext.Provider value={render}>{children}</LinkContext.Provider>;
}

export function useLink(): RenderLink {
  return useContext(LinkContext);
}
