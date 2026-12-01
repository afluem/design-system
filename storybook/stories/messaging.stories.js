import { createElement } from "react";
import {
  ContactImportScreen,
  ContactImportStartScreen,
  ContactScreen,
  ContactsScreen,
} from "./screens/contacts.tsx";
import { HomeScreen } from "./screens/home.tsx";
import {
  JourneyChecksScreen,
  JourneyEmailScreen,
  JourneyReportScreen,
  JourneyScreen,
  JourneysScreen,
} from "./screens/journeys.tsx";
import { TemplatesScreen } from "./screens/lists.tsx";
import {
  NewsletterChecksScreen,
  NewsletterContentScreen,
  NewsletterRecipientsScreen,
  NewsletterReportScreen,
  NewslettersScreen,
  TemplatePickScreen,
  TopicsScreen,
} from "./screens/newsletters.tsx";
import { ReviewScreen } from "./screens/review.tsx";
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
          "Every send with tabs by state over the totals of 30 days. Each row names its authors, the topic and how many people get it (the panel's Gets it before the send, the people sent it after), and its results once sent. A send in each person's time zone shows its first and last send in UTC.",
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
          "C or New: what to make, a newsletter, a journey or a template, and a prompt to copy into the agent the person connected. A newsletter goes on to its template.",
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
          "The ready templates and the workspace's own, each a thumbnail of its blocks. The panel says what the chosen one holds, the brand it takes, the checks it passes as is, and a prompt for the person's connected agent to fill it.",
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
          "The email block by block with each block's author, an agent named by its connection (Claude Code, Ana Souza); / in a block offers the blocks. The panel says who gets it: the topic's subscribers, less the suppressed and those outside the segment, the same counts Contacts shows; then from which address.",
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
          "What to improve first, each warning with the action that fixes it, then what passed by group. Approval, When and the summary sit beside it; the primary button names the act. In each person's time zone sends at that clock time where each person is, at UTC for people without a time zone, and the summary gives the first and last send.",
      },
    },
  },
  render: () => createElement(NewsletterChecksScreen),
};

export const NewsletterScheduled = {
  parameters: {
    docs: {
      description: {
        story:
          "Approved and scheduled in each person's time zone: the panel keeps the local time, the first and last send in UTC with the zone of each, and the people without a time zone.",
      },
    },
  },
  render: () => createElement(NewsletterChecksScreen, { scheduled: true }),
};

export const NewsletterReport = {
  parameters: {
    docs: {
      description: {
        story:
          "A sent newsletter: four results against the last ten sends of the topic; the people who opened in the first 24 hours by the hour of their first open, split by whether they clicked; links by clicks; and how each receiving provider treated it. Messages opens the Infrastructure list filtered to this send.",
      },
    },
  },
  render: () => createElement(NewsletterReportScreen),
};

export const NewsletterRecipients = {
  parameters: {
    docs: {
      description: {
        story:
          "Who got a sent newsletter and how far it went for each: Delivered, Opened, Clicked, Returned, Marked as spam or Unsubscribed. The Outcome filter counts what the report counts (Opened holds the people who clicked too), and a row opens the contact.",
      },
    },
  },
  render: () => createElement(NewsletterRecipientsScreen),
};

export const Topics = {
  render: () => createElement(TopicsScreen),
};

export const TemplateReview = {
  render: () => createElement(TemplateReviewScreen),
};

export const Validation = {
  render: () => createElement(ValidationScreen),
};

export const Journeys = {
  parameters: {
    docs: {
      description: {
        story:
          "Every journey with a tab per status (Draft, In review, Live, Paused): who built it and who turned it on, the trigger and its topic, the contacts in it now, the emails sent and its result, the conversion to its goal or, without a goal, the click rate. A draft or a journey in review names its failed checks.",
      },
    },
  },
  render: () => createElement(JourneysScreen),
};

export const Journey = {
  parameters: {
    docs: {
      description: {
        story:
          "A live journey: the trigger, then each step with its kind, its last author and its counts; the airmail dot marks contacts waiting now, and the counts of a branch add up. Selecting a node shows its settings in the panel; a saved change drafts the next version while contacts inside stay on theirs.",
      },
    },
  },
  render: () => createElement(JourneyScreen),
};

export const JourneyEmail = {
  parameters: {
    docs: {
      description: {
        story:
          "An email step opens in the template editor of newsletters, with the author of each block, the inbox line, the topic its unsubscribe link removes and what the email did since the journey was turned on.",
      },
    },
  },
  render: () => createElement(JourneyEmailScreen),
};

export const JourneyChecks = {
  parameters: {
    docs: {
      description: {
        story:
          "Checks of a journey in review, what to improve first: a path without an exit fails and blocks Turn on, whose reason the disabled button carries; a missing fallback warns. The panel says who reviews, who built it and how many contacts enter now and each week.",
      },
    },
  },
  render: () => createElement(JourneyChecksScreen),
};

export const JourneyTurnOn = {
  parameters: {
    docs: {
      description: {
        story:
          "Once nothing fails, a person turns it on after one dialog with who enters now, who enters each week from then on and how many emails it sends.",
      },
    },
  },
  render: () => createElement(JourneyChecksScreen, { fixed: true }),
};

export const JourneyReport = {
  parameters: {
    docs: {
      description: {
        story:
          "A live journey's report: entered, in progress, completed and left early; the contacts that entered each day; where contacts are now, completed or left; and each step with how many reached it, wait there, opened, clicked and left there.",
      },
    },
  },
  render: () => createElement(JourneyReportScreen),
};

export const Review = {
  parameters: {
    docs: {
      description: {
        story:
          "What outside agents proposed and a person decides: newsletters, journeys and contact imports, each with the connection that proposed it, its checks, the agent's note and how long it has waited. Approve (or Import, for a contact import) appears when the act is the person's and nothing fails; a failed check disables Turn on with its reason. Request changes sends a comment back to the agent.",
      },
    },
  },
  render: () => createElement(ReviewScreen),
};

export const ReviewWaitingOnAgent = {
  parameters: {
    docs: {
      description: {
        story:
          "Changes requested, waiting for the agent: the person's comment under the agent's note. The agent reads the comment through the API, changes the draft and asks for review again.",
      },
    },
  },
  render: () => createElement(ReviewScreen, { show: "agents" }),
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
        story: "Import starts with one CSV file; nothing changes until a person confirms.",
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
          "The proposal of an agent connection (Claude Code, Ana Souza) in its own words: the file and its first rows, then what it found (new contacts, existing ones, duplicates, invalid and suppressed addresses, the mapping). The person can change each column's field and picks the topics; the primary button counts what it imports.",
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
