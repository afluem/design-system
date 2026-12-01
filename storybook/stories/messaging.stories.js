import { createElement } from "react";
import { AgentChatScreen, JourneyScreen } from "./screens/agent.tsx";
import {
  ContactImportScreen,
  ContactImportStartScreen,
  ContactScreen,
  ContactsScreen,
} from "./screens/contacts.tsx";
import { HomeScreen } from "./screens/home.tsx";
import { JourneyListScreen, ReviewScreen, TemplatesScreen } from "./screens/lists.tsx";
import {
  NewsletterChecksScreen,
  NewsletterContentScreen,
  NewsletterReportScreen,
  NewslettersScreen,
  TemplatePickScreen,
  TopicsScreen,
} from "./screens/newsletters.tsx";
import { TemplateReviewScreen, ValidationScreen } from "./screens/template.tsx";

export default {
  title: "Screens/Messaging",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Home = {
  render: () => createElement(HomeScreen),
};

export const Newsletters = {
  parameters: {
    docs: {
      description: {
        story:
          "Every send with tabs by state over the totals of 30 days. Each row names its authors, the topic and how many people get it, and its results once sent.",
      },
    },
  },
  render: () => createElement(NewslettersScreen),
};

export const New = {
  parameters: {
    docs: {
      description: {
        story:
          "C or New: what to make, a newsletter, a journey or a template, or Ask the agent with what it will read attached. A newsletter goes on to its template.",
      },
    },
  },
  render: () => createElement(NewslettersScreen, { creating: true }),
};

export const StartFromATemplate = {
  parameters: {
    docs: {
      description: {
        story:
          "The ready templates and the workspace's own, each a thumbnail of its blocks. The panel says what the chosen one holds, the brand it takes, the checks it passes as is, and whether the agent fills it.",
      },
    },
  },
  render: () => createElement(TemplatePickScreen),
};

export const NewsletterContent = {
  parameters: {
    docs: {
      description: {
        story:
          "The email block by block with each block's author; / in a block offers the blocks and Ask the agent. The panel says who gets it and from which address.",
      },
    },
  },
  render: () => createElement(NewsletterContentScreen),
};

export const NewsletterChecks = {
  parameters: {
    docs: {
      description: {
        story:
          "What to improve first, each warning with the action that fixes it, then what passed by group. Approval, When and the summary sit beside it; the primary button names the act.",
      },
    },
  },
  render: () => createElement(NewsletterChecksScreen),
};

export const NewsletterReport = {
  parameters: {
    docs: {
      description: {
        story:
          "A sent newsletter: four results against the last ten sends of the topic, opens by hour, links by clicks, and how each receiving provider treated it.",
      },
    },
  },
  render: () => createElement(NewsletterReportScreen),
};

export const Topics = {
  render: () => createElement(TopicsScreen),
};

export const AgentChat = {
  render: () => createElement(AgentChatScreen),
};

export const TemplateReview = {
  render: () => createElement(TemplateReviewScreen),
};

export const Validation = {
  render: () => createElement(ValidationScreen),
};

export const Journey = {
  render: () => createElement(JourneyScreen),
};

export const Review = {
  parameters: {
    docs: {
      description: {
        story:
          "The approval queue. The selection bar is always present; Y approves the selection when nothing in it has a failed check.",
      },
    },
  },
  render: () => createElement(ReviewScreen),
};

export const JourneyList = {
  render: () => createElement(JourneyListScreen),
};

export const Templates = {
  render: () => createElement(TemplatesScreen),
};

export const Contacts = {
  parameters: {
    docs: {
      description: {
        story:
          "Every contact, newest first, with a tab per status that counts under the search and the topic. Suppressed contacts keep their topics; the status names why: Bounced, Complained, or Suppressed by hand. Import is the primary action; Add contact takes one address.",
      },
    },
  },
  render: () => createElement(ContactsScreen),
};

export const Contact = {
  parameters: {
    docs: {
      description: {
        story:
          "One contact: its topics with Save topics, and what it received with the outcome. A topic the contact left stays unchecked and disabled, because only the contact can subscribe again.",
      },
    },
  },
  render: () => createElement(ContactScreen),
};

export const ContactSuppressed = {
  parameters: {
    docs: {
      description: {
        story:
          "A suppressed contact opens on the record that stops its mail: what happened, when, on which newsletter and the evidence, with Open in Infrastructure. The record is the one Suppressions lists.",
      },
    },
  },
  render: () => createElement(ContactScreen, { suppressed: true }),
};

export const ContactImportStart = {
  parameters: {
    docs: {
      description: {
        story: "Import starts with one CSV file; the agent reads it before anything changes.",
      },
    },
  },
  render: () => createElement(ContactImportStartScreen),
};

export const ContactImport = {
  parameters: {
    docs: {
      description: {
        story:
          "The agent's proposal in its own words: the file and its first rows, then what it found (new contacts, existing ones, duplicates, invalid and suppressed addresses, the mapping). The person can change each column's field and picks the topics; the primary button counts what it imports.",
      },
    },
  },
  render: () => createElement(ContactImportScreen),
};

export const ContactImportResult = {
  parameters: {
    docs: {
      description: {
        story:
          "After the person confirms: added, updated and skipped, each skipped row with its reason, and who mapped and who confirmed.",
      },
    },
  },
  render: () => createElement(ContactImportScreen, { done: true }),
};
