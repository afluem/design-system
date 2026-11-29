import { createElement } from "react";
import { AgentChatScreen, JourneyScreen } from "./screens/agent.tsx";
import { ContactsImportScreen, HomeScreen } from "./screens/home.tsx";
import { JourneyListScreen, ReviewScreen, TemplatesScreen } from "./screens/lists.tsx";
import { TemplateReviewScreen, ValidationScreen } from "./screens/template.tsx";

export default {
  title: "Screens/Journeys",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Home = {
  render: () => createElement(HomeScreen),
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
