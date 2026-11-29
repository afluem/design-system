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
    () => `<div class="eg-demo-pane"><div class="eg-demo-matrix"><span class="eg-demo-label"></span><span class="eg-demo-label">Default</span><span class="eg-demo-label">Hover</span><span class="eg-demo-label">Pressed</span><span class="eg-demo-label">Focus</span><span class="eg-demo-label">Disabled</span><span class="eg-demo-label">Loading</span>
<span class="eg-demo-label">secondary</span><button type="button" class="eg-button">Export</button><button type="button" class="eg-button" data-state="hover">Export</button><button type="button" class="eg-button" data-state="active">Export</button><button type="button" class="eg-button" data-state="focus">Export</button><button type="button" class="eg-button" disabled>Export</button><button type="button" class="eg-button" aria-busy="true"><span class="eg-spinner"></span>Export</button>
<span class="eg-demo-label">primary</span><button type="button" class="eg-button eg-button--primary">Send</button><button type="button" class="eg-button eg-button--primary" data-state="hover">Send</button><button type="button" class="eg-button eg-button--primary" data-state="active">Send</button><button type="button" class="eg-button eg-button--primary" data-state="focus">Send</button><button type="button" class="eg-button eg-button--primary" disabled>Send</button><button type="button" class="eg-button eg-button--primary" aria-busy="true"><span class="eg-spinner"></span>Send</button>
<span class="eg-demo-label">ghost</span><button type="button" class="eg-button eg-button--ghost">Cancel</button><button type="button" class="eg-button eg-button--ghost" data-state="hover">Cancel</button><button type="button" class="eg-button eg-button--ghost" data-state="active">Cancel</button><button type="button" class="eg-button eg-button--ghost" data-state="focus">Cancel</button><button type="button" class="eg-button eg-button--ghost" disabled>Cancel</button><button type="button" class="eg-button eg-button--ghost" aria-busy="true"><span class="eg-spinner"></span>Cancel</button>
<span class="eg-demo-label">danger</span><button type="button" class="eg-button eg-button--danger">Remove</button><button type="button" class="eg-button eg-button--danger" data-state="hover">Remove</button><button type="button" class="eg-button eg-button--danger" data-state="active">Remove</button><button type="button" class="eg-button eg-button--danger" data-state="focus">Remove</button><button type="button" class="eg-button eg-button--danger" disabled>Remove</button><button type="button" class="eg-button eg-button--danger" aria-busy="true"><span class="eg-spinner"></span>Remove</button></div></div>`,
};

export const WithIcons = {
  render: () =>
    `<div class="eg-demo-pane eg-demo-row"><button type="button" class="eg-button eg-button--primary eg-button--sm">${icon("plus")}Add domain</button><button type="button" class="eg-button eg-button--primary">${icon("send")}Send test message</button><button type="button" class="eg-button eg-button--primary eg-button--lg">Create API key</button><button type="button" class="eg-button">Export CSV<span class="eg-kbd">E</span></button><button type="button" class="eg-button eg-button--icon" aria-label="Refresh">${icon("refresh")}</button><span class="eg-tooltip"><button type="button" class="eg-button eg-button--ghost eg-button--icon" aria-label="Search">${icon("search")}</button><span class="eg-tooltip-bubble">Search<span class="eg-kbd">/</span></span></span></div>`,
};
