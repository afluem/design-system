import { createElement } from "react";
import { CHART, SPARK } from "./console/art.js";
import { icon, viewShell } from "./lib.js";
import {
  DomainScreen,
  IpsAndPoolsScreen,
  MessageScreen,
  QueuesScreen,
} from "./screens/details.tsx";
import { MessagesScreen, SuppressionsScreen } from "./screens/lists.tsx";

export default {
  title: "Screens/Infrastructure",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Overview = {
  render: () =>
    `${viewShell(
      "Infrastructure",
      "Overview",
      `
<div class="af-page-header">
<div><div class="af-crumbs">mail.example.com</div><h2>Overview</h2><p>Last 24 hours, all domains, times in UTC.</p></div>
<div class="af-page-header-actions"><fieldset class="af-segmented"><legend class="af-sr">Range</legend><button type="button">1h</button><button type="button" aria-pressed="true">24h</button><button type="button">7d</button></fieldset><button type="button" class="af-button">${icon("refresh")}Refresh</button><button type="button" class="af-button af-button--primary">${icon("send")}Send test</button></div>
</div>
<div class="af-metrics">
<div class="af-metric"><span class="af-metric-label">${icon("send")}Sent</span><span class="af-metric-value">18,402</span><span class="af-metric-delta"><span class="af-ok">+6.2%</span>${SPARK.s1}</span></div>
<div class="af-metric"><span class="af-metric-label">${icon("ok")}Delivered</span><span class="af-metric-value">97.8<small>%</small></span><span class="af-metric-delta"><span class="af-ok">+0.4 pt</span>${SPARK.s2}</span></div>
<div class="af-metric"><span class="af-metric-label">${icon("warn")}Deferred</span><span class="af-metric-value">1.6<small>%</small></span><span class="af-metric-delta"><span>212 greylisted</span>${SPARK.s3}</span></div>
<div class="af-metric"><span class="af-metric-label">${icon("fail")}Returned</span><span class="af-metric-value">0.6<small>%</small></span><span class="af-metric-delta"><span class="af-fail">+0.2 pt</span>${SPARK.s4}</span></div>
</div>
<div class="af-card">
<div class="af-card-head"><h3>Volume by hour</h3><div class="af-legend"><span><i style="background: var(--af-color-ok-solid)"></i>Delivered</span><span><i style="background: var(--af-color-warn-solid)"></i>Deferred</span><span><i style="background: var(--af-color-fail-solid)"></i>Returned</span></div></div>
<div class="af-chart">${CHART}</div>
</div>
<div class="af-card"><div class="af-card-head"><h3>Sources</h3><span class="af-muted af-text-caption">24h</span></div><div class="af-table-scroll"><table class="af-table af-table--fixed" style="--af-table-min: 502px"><colgroup><col><col style="width: 130px"><col style="width: 84px"><col style="width: 84px"><col style="width: 84px"></colgroup><thead><tr><th>Source</th><th>Kind</th><th class="af-num">Sent</th><th class="af-num">Delivered</th><th class="af-num">Returned</th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">prod-billing</a></td><td class="af-muted">API key</td><td class="af-num af-mono">14,120</td><td class="af-num af-mono">98.1%</td><td class="af-num af-mono">0.4%</td></tr><tr><td><a class="af-rowlink" href="#top">Welcome series</a></td><td class="af-muted">Journey</td><td class="af-num af-mono">1,225</td><td class="af-num af-mono">97.9%</td><td class="af-num af-mono">1.0%</td></tr><tr><td><a class="af-rowlink" href="#top">Renewal reminders</a></td><td class="af-muted">Journey</td><td class="af-num af-mono">1,087</td><td class="af-num af-mono">98.6%</td><td class="af-num af-mono">0.3%</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">smtp-relay-01</a></td><td class="af-muted">SMTP credential</td><td class="af-num af-mono">1,970</td><td class="af-num af-mono">96.2%</td><td class="af-num af-mono">1.9%</td></tr></tbody></table></div></div>
<div class="af-columns">
<div class="af-card">
<div class="af-card-head"><h3>Needs attention</h3><span class="af-count">3</span></div>
<ul class="af-attention">
<li><span class="af-fail">${icon("fail")}</span><div>Return-Path CNAME does not match<p>bounce.example.com points to bounce.example.net. Bounces will not reach this instance.</p></div><button type="button" class="af-button af-button--sm">Fix</button></li>
<li><span class="af-warn">${icon("warn")}</span><div>203.0.113.25 has no matching PTR<p>The HELO name is mail.example.com; reverse DNS returns nothing. Some receivers defer on this.</p></div><button type="button" class="af-button af-button--sm">Details</button></li>
<li><span class="af-warn">${icon("clock")}</span><div>DMARC record pending for 2 days<p>Without DMARC, large receivers apply their own policy.</p></div><button type="button" class="af-button af-button--ghost af-button--sm">Copy record</button></li>
</ul>
</div>
<div class="af-card">
<div class="af-card-head"><h3>Top reply codes</h3><p>24h</p></div>
<div class="af-table-scroll" tabindex="0" role="region" aria-label="Top reply codes"><table class="af-table">
<thead><tr><th>Reply</th><th>Meaning</th><th class="af-num">Count</th></tr></thead>
<tbody>
<tr><td class="af-mono af-ok">250 2.0.0</td><td>Accepted</td><td class="af-muted af-num">17,996</td></tr>
<tr><td class="af-mono af-warn">451 4.7.1</td><td>Greylisted</td><td class="af-muted af-num">212</td></tr>
<tr><td class="af-mono af-warn">421 4.7.0</td><td>Rate limited by receiver</td><td class="af-muted af-num">83</td></tr>
<tr><td class="af-mono af-fail">550 5.1.1</td><td>Mailbox does not exist</td><td class="af-muted af-num">96</td></tr>
<tr><td class="af-mono af-fail">554 5.7.1</td><td>Rejected by policy</td><td class="af-muted af-num">15</td></tr>
</tbody>
</table></div>
</div>
</div>
`,
    )}`,
};

export const Messages = {
  render: () => createElement(MessagesScreen),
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
          "Each record shows the expected value with a copy button and, when it differs, what DNS returned.",
      },
    },
  },
  render: () => createElement(DomainScreen),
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
  render: () =>
    `${viewShell(
      "Infrastructure",
      "Webhooks",
      `<div class="af-page-header"><div><div class="af-crumbs">Webhooks</div><h2 class="af-mono">https://hooks.example.com/afluem</h2></div><div class="af-page-header-actions"><button type="button" class="af-button">Send test event</button><button type="button" class="af-button">${icon("pause")}Disable</button></div></div>
<div class="af-detail" style="--af-detail-aside: 340px">
<div style="display: grid; gap: 12px"><div class="af-page-header"><h3 class="af-text-heading" style="margin: 0">Deliveries</h3><span class="af-chip">${icon("plus")}Status</span></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table af-table--fixed" style="--af-table-min: 670px"><colgroup><col style="width: 200px"><col style="width: 110px"><col style="width: 70px"><col style="width: 70px"><col style="width: 110px"><col style="width: 110px"></colgroup><thead><tr><th>Event</th><th>Status</th><th>Code</th><th class="af-num">Attempt</th><th class="af-num">Duration</th><th class="af-num">Time, UTC</th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">message.delivered</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">200</td><td class="af-num af-mono">1</td><td class="af-num af-mono">84 ms</td><td class="af-num af-mono">14:31:07</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.deferred</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">200</td><td class="af-num af-mono">1</td><td class="af-num af-mono">91 ms</td><td class="af-num af-mono">14:30:52</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.returned</a></td><td><span class="af-status af-status--warn">${icon("refresh")}Retrying</span></td><td class="af-mono af-warn">503</td><td class="af-num af-mono">2</td><td class="af-num af-mono">30,000 ms</td><td class="af-num af-mono">14:30:18</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.delivered</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">200</td><td class="af-num af-mono">1</td><td class="af-num af-mono">77 ms</td><td class="af-num af-mono">14:30:40</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.complained</a></td><td><span class="af-status af-status--fail">${icon("fail")}Failed</span></td><td class="af-mono af-fail">404</td><td class="af-num af-mono">5</td><td class="af-num af-mono">112 ms</td><td class="af-num af-mono">13:02:11</td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">1-25 of 3,912</span><span class="af-pager"><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><a href="#top">2</a><span>...</span><a href="#top">157</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div></div>
<aside class="af-panel">
<section><h4>Endpoint</h4><div class="af-panel-row"><span>Status</span><span class="af-status af-status--ok">${icon("ok")}Enabled</span></div><div class="af-panel-row"><span>Events</span><span class="af-mono">message.*</span></div><div class="af-panel-row"><span>Success, 24h</span><span class="af-mono">99.6%</span></div></section>
<section><h4>Signing secret</h4><div class="af-secret"><code>whsec_••••••••••••••••3kQe</code><button type="button" class="af-icon-button" aria-label="Reveal signing secret">${icon("eye")}</button><button type="button" class="af-icon-button" aria-label="Copy signing secret">${icon("copy")}</button></div><div class="af-panel-row"><span class="af-muted af-text-caption">Header <span class="af-mono">Afluem-Signature</span></span><button type="button" class="af-button af-button--ghost af-button--sm">Roll secret</button></div></section>
<section><h4>Retries</h4><div class="af-panel-row"><span>Schedule</span><span class="af-mono">5 tries over 24h</span></div><div class="af-panel-row"><span>Then</span><span>Disabled, admins notified</span></div></section>
</aside></div>`,
    )}`,
};
