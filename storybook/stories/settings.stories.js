import { createElement } from "react";
import {
  ApiKeysScreen,
  BrandScreen,
  MembersScreen,
  SmtpCredentialsScreen,
} from "./screens/settings.tsx";

export default {
  title: "Screens/Settings",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Brand = {
  parameters: {
    docs: {
      description: {
        story:
          "The logo, color, font and postal address every template takes, so a newsletter starts on brand. One Save for the form.",
      },
    },
  },
  render: () => createElement(BrandScreen),
};

export const Members = {
  render: () => createElement(MembersScreen),
};

export const InviteMembers = {
  parameters: {
    docs: {
      description: {
        story:
          "C or Invite members: the address, the role and the access to each view. The person shows in the list with Invite sent until they join.",
      },
    },
  },
  render: () => createElement(MembersScreen, { inviting: true }),
};

export const ApiKeys = {
  name: "API keys",
  parameters: {
    docs: {
      description: {
        story:
          "Each key shows its prefix and last four characters, its access, its expiry and how it was last used: through the API, MCP or SMTP. C creates a key.",
      },
    },
  },
  render: () => createElement(ApiKeysScreen),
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
  render: () => createElement(ApiKeysScreen, { justCreated: true }),
};

export const SmtpCredentials = {
  name: "SMTP credentials",
  parameters: {
    docs: {
      description: {
        story:
          "A username and password for a device or app that speaks SMTP, limited to the senders it may use. The connection values sit beside the list. C creates a credential; the password is shown once.",
      },
    },
  },
  render: () => createElement(SmtpCredentialsScreen),
};
