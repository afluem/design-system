import "@afluem/tokens/tokens.css";
import "@afluem/ui/components.css";
import "./preview.css";
import theme from "./theme.js";

const applyTheme = (theme) => {
  const root = document.documentElement;
  if (theme === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", theme);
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
    (story, context) => {
      applyTheme(context.globals.theme);
      const stage = document.createElement("div");
      stage.className = "sb-stage";
      if (context.parameters.stage === "flush") stage.classList.add("sb-stage--flush");
      if (context.viewMode === "docs") stage.classList.add("sb-stage--inline");
      if (context.globals.layer === "console") stage.dataset.layer = "console";
      const out = story();
      if (typeof out === "string") stage.innerHTML = out;
      else stage.append(out);
      return stage;
    },
  ],
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true },
    docs: { theme },
    a11y: { test: "error" },
    options: {
      storySort: {
        order: ["Introduction", "Getting started", "Foundations", "Counter", "Console", "Screens"],
      },
    },
  },
};
