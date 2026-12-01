import { createElement } from "react";
import { AgentConnectionScreen, AgentsScreen, ConnectAgentScreen } from "./screens/agents.tsx";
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

export const Agents = {
  parameters: {
    docs: {
      description: {
        story:
          "Every outside agent connected to the workspace, each a named principal: the client and the person who connected it. Its scopes, its last activity and its calls in 7 days; a row opens its activity. The rules: whether an agent's contact import applies without a person (off by default), and who may grant contacts:read:pii. C connects an agent.",
      },
    },
  },
  render: () => createElement(AgentsScreen),
};

export const ConnectAgent = {
  parameters: {
    docs: {
      description: {
        story:
          "The MCP server URL, then how to add it to each client: Claude Code, Claude desktop and web, ChatGPT, Cursor, or any harness through the API with a key and the OpenAPI URL. The scopes an agent may ask for at consent; none approves, sends or turns on. The panel waits for the first call.",
      },
    },
  },
  render: () => createElement(ConnectAgentScreen),
};

export const AgentConnected = {
  parameters: {
    docs: {
      description: {
        story:
          "After the person allowed it: the connection by name, its first call and its scopes, a prompt to try, and its activity.",
      },
    },
  },
  render: () => createElement(ConnectAgentScreen, { connected: true }),
};

export const AgentConsent = {
  parameters: {
    docs: {
      description: {
        story:
          "What the person sees in the browser when an agent connects through OAuth: the client, the workspace, who signs in, where it returns, and a checkbox per scope with what it lets the agent do. contacts:read:pii is off unless the person checks it. The agent cannot approve, send or turn on; that line stays.",
      },
    },
  },
  render: () => createElement(AgentsScreen, { consent: true }),
};

export const AgentConnection = {
  parameters: {
    docs: {
      description: {
        story:
          "One connection: what it created, changed, tested and asked review for, with links, each call's tool and result, a refused call included. The panel holds its owner, scopes and counts. Revoke stops its calls at once; what it drafted keeps its name.",
      },
    },
  },
  render: () => createElement(AgentConnectionScreen),
};
