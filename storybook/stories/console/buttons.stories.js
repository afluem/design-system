import { icon } from "../lib.js";

export default {
  title: "Console/Buttons",
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          'Under `data-layer="console"` buttons are 32px, radius 6, weight 500, with a hairline edge and no press shift. One primary per view, named verb first.',
      },
    },
  },
};

export const States = {
  render:
    () => `<div class="af-demo-pane"><div class="af-demo-matrix"><span class="af-demo-label"></span><span class="af-demo-label">Default</span><span class="af-demo-label">Hover</span><span class="af-demo-label">Pressed</span><span class="af-demo-label">Focus</span><span class="af-demo-label">Disabled</span><span class="af-demo-label">Loading</span>
<span class="af-demo-label">secondary</span><button type="button" class="af-button">Export</button><button type="button" class="af-button" data-state="hover">Export</button><button type="button" class="af-button" data-state="active">Export</button><button type="button" class="af-button" data-state="focus">Export</button><button type="button" class="af-button" disabled>Export</button><button type="button" class="af-button" aria-busy="true"><span class="af-spinner"></span>Export</button>
<span class="af-demo-label">primary</span><button type="button" class="af-button af-button--primary">Send</button><button type="button" class="af-button af-button--primary" data-state="hover">Send</button><button type="button" class="af-button af-button--primary" data-state="active">Send</button><button type="button" class="af-button af-button--primary" data-state="focus">Send</button><button type="button" class="af-button af-button--primary" disabled>Send</button><button type="button" class="af-button af-button--primary" aria-busy="true"><span class="af-spinner"></span>Send</button>
<span class="af-demo-label">ghost</span><button type="button" class="af-button af-button--ghost">Cancel</button><button type="button" class="af-button af-button--ghost" data-state="hover">Cancel</button><button type="button" class="af-button af-button--ghost" data-state="active">Cancel</button><button type="button" class="af-button af-button--ghost" data-state="focus">Cancel</button><button type="button" class="af-button af-button--ghost" disabled>Cancel</button><button type="button" class="af-button af-button--ghost" aria-busy="true"><span class="af-spinner"></span>Cancel</button>
<span class="af-demo-label">danger</span><button type="button" class="af-button af-button--danger">Remove</button><button type="button" class="af-button af-button--danger" data-state="hover">Remove</button><button type="button" class="af-button af-button--danger" data-state="active">Remove</button><button type="button" class="af-button af-button--danger" data-state="focus">Remove</button><button type="button" class="af-button af-button--danger" disabled>Remove</button><button type="button" class="af-button af-button--danger" aria-busy="true"><span class="af-spinner"></span>Remove</button></div></div>`,
};

export const WithIcons = {
  render: () =>
    `<div class="af-demo-pane af-demo-row"><button type="button" class="af-button af-button--primary af-button--sm">${icon("plus")}Add domain</button><button type="button" class="af-button af-button--primary">${icon("send")}Send test message</button><button type="button" class="af-button af-button--primary af-button--lg">Create API key</button><button type="button" class="af-button">Export CSV<span class="af-kbd">E</span></button><button type="button" class="af-button af-button--icon" aria-label="Refresh">${icon("refresh")}</button><span class="af-tooltip"><button type="button" class="af-button af-button--ghost af-button--icon" aria-label="Search">${icon("search")}</button><span class="af-tooltip-bubble">Search<span class="af-kbd">/</span></span></span></div>`,
};
