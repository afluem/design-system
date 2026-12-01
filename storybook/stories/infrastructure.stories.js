import { createElement } from "react";
import {
  DomainScreen,
  IpsAndPoolsScreen,
  MessageScreen,
  QueuesScreen,
} from "./screens/details.tsx";
import { DomainsScreen, ProviderDomainScreen } from "./screens/domains.tsx";
import { MessagesScreen, SuppressionsScreen } from "./screens/lists.tsx";
import { DeferredScreen, DeliveredScreen } from "./screens/metrics.tsx";
import { OverviewScreen, WebhookScreen } from "./screens/overview.tsx";
import { FirstRunScreen } from "./screens/providers.tsx";
import { WebhookDeliveryScreen } from "./screens/webhook-delivery.tsx";

export default {
  title: "Screens/Infrastructure",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const FirstRun = {
  parameters: {
    docs: {
      description: {
        story:
          "Infrastructure before any provider is connected: an empty Overview with one action, Connect a provider, the shortest path to the first events. The sidebar has no counts and the queue is empty.",
      },
    },
  },
  render: () => createElement(FirstRunScreen),
};

export const Overview = {
  parameters: {
    docs: {
      description: {
        story:
          "With Amazon SES connected in Observe, a strip under the metrics holds each region's account health: the 24-hour quota used, and the bounce and complaint rates on a track that ends at the SES pause rate with a mark at its review rate. A region in the sandbox is a warning under Needs attention.",
      },
    },
  },
  render: () => createElement(OverviewScreen),
};

export const OverviewRefreshing = {
  parameters: {
    docs: {
      description: {
        story:
          "After Refresh: the page stays in place at 60% while the numbers load again, and the loader floats over it with no card: the avatar of the mark, its brush drawing the circle and lifting off through the gap. It shows after 200ms, so a fast refresh never flashes it, and stands still under reduced motion.",
      },
    },
  },
  render: () => createElement(OverviewScreen, { refreshing: true }),
};

export const SendTest = {
  parameters: {
    docs: {
      description: {
        story:
          "The primary action of Infrastructure, from the page header or the C key: one message to an address the operator owns, from a chosen sender and IP pool.",
      },
    },
  },
  render: () => createElement(OverviewScreen, { test: "form" }),
};

export const SendTestResult = {
  parameters: {
    docs: {
      description: {
        story:
          "The result replaces the form in the same dialog: the rubber stamp with the reply code, the message it created, and the session receipt of the delivery.",
      },
    },
  },
  render: () => createElement(OverviewScreen, { test: "result" }),
};

export const Messages = {
  render: () => createElement(MessagesScreen),
};

export const MessagesOfANewsletter = {
  parameters: {
    docs: {
      description: {
        story:
          "Messages from a newsletter's report: the Newsletter chip holds the whole send, so the range gives way until the chip is removed. Each message's source is the newsletter (kind Newsletter), and its page says Accepted from Newsletter with a link to the report.",
      },
    },
  },
  render: () => createElement(MessagesScreen, { newsletter: true }),
};

export const Message = {
  parameters: {
    docs: {
      description: {
        story:
          "One message: J and K move to the next and previous message of the list the person came from.",
      },
    },
  },
  render: () => createElement(MessageScreen),
};

export const Queues = {
  render: () => createElement(QueuesScreen),
};

export const Domain = {
  parameters: {
    docs: {
      description: {
        story:
          "Each record shows the expected value with a copy button and, when it differs, what DNS returned. Under the records, the receipt of the last check: one query and answer per record, and the resolver that answered.",
      },
    },
  },
  render: () => createElement(DomainScreen),
};

export const Domains = {
  parameters: {
    docs: {
      description: {
        story:
          "The instance's own domains and the identities a provider brought in, one row per domain and region, since SES verifies an identity per region. Route 53 zone shows the hosted zone Afluem found for the domain, when it was allowed to look.",
      },
    },
  },
  render: () => createElement(DomainsScreen),
};

export const DomainFromProvider = {
  parameters: {
    docs: {
      description: {
        story:
          "A domain identity from Amazon SES, still pending: the three Easy DKIM CNAMEs (token and SigningHostedZone from GetEmailIdentity), the custom MAIL FROM MX and SPF, and DMARC. Route 53 setup shows only because a hosted zone for the domain was found; it needs its own grant, shown as Terraform, scoped to that zone.",
      },
    },
  },
  render: () => createElement(ProviderDomainScreen),
};

export const IpsAndPools = {
  render: () => createElement(IpsAndPoolsScreen),
};

export const Suppressions = {
  render: () => createElement(SuppressionsScreen),
};

export const Webhook = {
  parameters: {
    docs: {
      description: {
        story:
          "The signing secret is masked until revealed; Roll secret replaces it. Deliveries retry 5 times over 24 hours, then the endpoint is disabled.",
      },
    },
  },
  render: () => createElement(WebhookScreen),
};

export const WebhookDelivery = {
  parameters: {
    docs: {
      description: {
        story:
          "One delivery of one event: every attempt with what happened, then the request as sent and the response as received, each with a copy button. Redeliver now sends the same event again without waiting for the next try.",
      },
    },
  },
  render: () => createElement(WebhookDeliveryScreen),
};

export const Delivered = {
  parameters: {
    docs: {
      description: {
        story:
          "The page behind the Delivered metric of the Overview: the four metrics as tabs, the rate with its previous period and its 95% floor, the facts that explain it, and the providers that moved it. A breakdown row filters the page; Messages opens the list with the same range and filters.",
      },
    },
  },
  render: () => createElement(DeliveredScreen),
};

export const Deferred = {
  parameters: {
    docs: {
      description: {
        story:
          "The page behind Deferred: what is in the queue now and how old it is per provider, the deferred attempts over the range, and each reason with the reply a receiver gave.",
      },
    },
  },
  render: () => createElement(DeferredScreen),
};
