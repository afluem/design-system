import { createElement } from "react";
import "@afluem/ui/fonts.css";
import "@afluem/tokens/tokens.css";
import "@afluem/ui/components.css";
import "./preview.css";
import theme from "./theme.js";

const applyTheme = (theme) => {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
};

const applyLayer = (layer) => {
  if (layer) document.body.setAttribute("data-layer", layer);
  else document.body.removeAttribute("data-layer");
};

export default {
  globalTypes: {
    theme: {
      description: "Day shift, night shift or the system setting",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        items: [
          { value: "system", title: "System" },
          { value: "light", title: "Day shift" },
          { value: "dark", title: "Night shift" },
        ],
        dynamicTitle: true,
      },
    },
    layer: {
      description: "Public pages or the self-hosted console",
      toolbar: {
        title: "Layer",
        icon: "component",
        items: [
          { value: "counter", title: "Counter" },
          { value: "console", title: "Console" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "system", layer: "counter" },
  decorators: [
    (Story, context) => {
      applyTheme(context.globals.theme);
      const className = [
        "sb-stage",
        context.parameters.stage === "flush" && "sb-stage--flush",
        context.viewMode === "docs" && "sb-stage--inline",
      ]
        .filter(Boolean)
        .join(" ");
      const layer = context.globals.layer === "console" ? "console" : undefined;
      applyLayer(layer);
      const out = context.undecoratedStoryFn(context);
      if (typeof out === "string") {
        return createElement("div", {
          className,
          "data-layer": layer,
          dangerouslySetInnerHTML: { __html: out },
        });
      }
      return createElement("div", { className, "data-layer": layer }, createElement(Story));
    },
  ],
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
    docs: {
      theme,
      source: {
        transform: (code, context) => {
          const out = context.undecoratedStoryFn(context);
          return typeof out === "string" ? out.trim() : code;
        },
      },
    },
    a11y: { test: "error" },
    options: {
      storySort: {
        order: [
          "Introduction",
          "Getting started",
          "Foundations",
          "Counter",
          "Console",
          "React",
          "Screens",
        ],
      },
    },
  },
};
