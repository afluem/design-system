import { createElement } from "react";
import { ApiKeyCreatedScreen, MembersScreen } from "./screens/settings.tsx";

export default {
  title: "Screens/Settings",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Members = {
  render: () => createElement(MembersScreen),
};

export const ApiKeyCreated = {
  parameters: {
    docs: {
      description: {
        story:
          "The key is shown once. The dialog does not close on Escape or the backdrop, and Done asks once before closing when nothing was copied.",
      },
    },
  },
  render: () => createElement(ApiKeyCreatedScreen),
};
