import { createElement } from "react";
import { AgentChatScreen, JourneyScreen } from "./screens/agent.tsx";
import { ContactsImportScreen, HomeScreen } from "./screens/home.tsx";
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

export const ContactsImport = {
  parameters: {
    docs: {
      description: {
        story:
          "Import contacts: the chosen file is one row with its facts, Replace and Remove; the sentence above the buttons says what the import will do, and the primary button counts it.",
      },
    },
  },
  render: () => createElement(ContactsImportScreen),
};
