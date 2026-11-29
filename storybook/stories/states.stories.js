import { createElement } from "react";
import {
  DisabledWithReasonScreen,
  LoadErrorScreen,
  NoAccessScreen,
  NoMatchScreen,
  NothingYetScreen,
  PendingScreen,
  ShortcutsDialogScreen,
  ToastWithUndoScreen,
} from "./screens/states.tsx";

export default {
  title: "Screens/States",
  globals: { layer: "console" },
};

export const NothingYet = {
  parameters: {
    docs: { description: { story: "An empty page: a title and at most one action." } },
  },
  render: () => createElement(NothingYetScreen),
};

export const NoMatch = {
  parameters: {
    docs: {
      description: { story: "A search or filter with no result: the query and Clear filters." },
    },
  },
  render: () => createElement(NoMatchScreen),
};

export const LoadError = {
  parameters: {
    docs: {
      description: { story: "What did not load, that nothing was changed, a reference and Retry." },
    },
  },
  render: () => createElement(LoadErrorScreen),
};

export const Pending = {
  parameters: {
    docs: {
      description: {
        story:
          "Rows already on screen stay at 60% with aria-busy while new rows load. No spinner, no skeleton.",
      },
    },
  },
  render: () => createElement(PendingScreen),
};

export const NoAccess = {
  parameters: {
    docs: {
      description: { story: "A view the person cannot open: what is missing and whom to ask." },
    },
  },
  render: () => createElement(NoAccessScreen),
};

export const DisabledWithReason = {
  parameters: {
    docs: {
      description: {
        story: "A disabled control carries its reason when nothing else on the page shows it.",
      },
    },
  },
  render: () => createElement(DisabledWithReasonScreen),
};

export const ToastWithUndo = {
  parameters: {
    docs: {
      description: {
        story: "A toast names what happened and offers Undo when the action can be undone.",
      },
    },
  },
  render: () => createElement(ToastWithUndoScreen),
};

export const ShortcutsDialog = {
  parameters: {
    docs: {
      description: {
        story: "? opens the list. The switch turns every single-key shortcut off (WCAG 2.1.4).",
      },
    },
  },
  render: () => createElement(ShortcutsDialogScreen),
};
