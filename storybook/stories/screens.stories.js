import { CHART, SPARK } from "./console/art.js";
import { icon, MARK } from "./lib.js";

export default {
  title: "Screens/Console overview",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Overview = {
  render: () => `<div class="eg-shell">
<aside class="eg-sidebar">
<div class="eg-instance"><img src="${MARK}" alt=""><span><b>mail.example.com</b><small>self-hosted / prod</small></span>${icon("updown")}</div>
<button type="button" class="eg-search-trigger">${icon("search")}Search<span class="eg-kbd">Cmd K</span></button>
<nav class="eg-nav" aria-label="Console">
<a href="#top" aria-current="page">${icon("activity")}Overview</a>
<a href="#top">${icon("inbox")}Messages</a>
<a href="#top">${icon("layers")}Queues<span class="eg-count">214</span></a>
<small>Configure</small>
<a href="#top">${icon("globe")}Domains<span class="eg-count">1</span></a>
<a href="#top">${icon("server")}IPs and pools</a>
<a href="#top">${icon("zap")}Webhooks</a>
<a href="#top">${icon("key")}API keys</a>
<small>Deliverability</small>
<a href="#top">${icon("ban")}Suppressions</a>
<a href="#top">${icon("sliders")}Settings</a>
</nav>
<div class="eg-health">
<header>Instance<span>v0.4.0</span></header>
<ul>
<li><span class="eg-dot eg-dot--ok">SMTP :25</span><span>listening</span></li>
<li><span class="eg-dot eg-dot--ok">Submission :587</span><span>listening</span></li>
<li><span class="eg-dot eg-dot--warn">Queue</span><span>214 / 3m</span></li>
<li><span class="eg-dot eg-dot--ok">Disk</span><span>38% used</span></li>
</ul>
<span class="eg-health-update">${icon("up")}v0.5.0 available</span>
</div>
</aside>
<div class="eg-content">
<div class="eg-page-header">
<div><div class="eg-crumbs">mail.example.com</div><h2>Overview</h2><p>Last 24 hours, all domains, times in UTC.</p></div>
<div class="eg-page-header-actions"><fieldset class="eg-segmented"><legend class="eg-sr">Range</legend><button type="button">1h</button><button type="button" aria-pressed="true">24h</button><button type="button">7d</button></fieldset><button type="button" class="eg-button">${icon("refresh")}Refresh</button><button type="button" class="eg-button eg-button--primary">${icon("send")}Send test</button></div>
</div>
<div class="eg-metrics">
<div class="eg-metric"><span class="eg-metric-label">${icon("send")}Sent</span><span class="eg-metric-value">18,402</span><span class="eg-metric-delta"><span class="eg-ok">+6.2%</span>${SPARK.s1}</span></div>
<div class="eg-metric"><span class="eg-metric-label">${icon("ok")}Delivered</span><span class="eg-metric-value">97.8<small>%</small></span><span class="eg-metric-delta"><span class="eg-ok">+0.4 pt</span>${SPARK.s2}</span></div>
<div class="eg-metric"><span class="eg-metric-label">${icon("warn")}Deferred</span><span class="eg-metric-value">1.6<small>%</small></span><span class="eg-metric-delta"><span>212 greylisted</span>${SPARK.s3}</span></div>
<div class="eg-metric"><span class="eg-metric-label">${icon("fail")}Returned</span><span class="eg-metric-value">0.6<small>%</small></span><span class="eg-metric-delta"><span class="eg-fail">+0.2 pt</span>${SPARK.s4}</span></div>
</div>
<div class="eg-card">
<div class="eg-card-head"><h3>Volume by hour</h3><div class="eg-legend"><span><i style="background: var(--eg-color-ok-solid)"></i>Delivered</span><span><i style="background: var(--eg-color-warn-solid)"></i>Deferred</span><span><i style="background: var(--eg-color-fail-solid)"></i>Returned</span></div></div>
<div class="eg-chart">${CHART}</div>
</div>
<div class="eg-demo-grid">
<div class="eg-card">
<div class="eg-card-head"><h3>Needs attention</h3><span class="eg-count">3</span></div>
<ul class="eg-attention">
<li><span class="eg-fail">${icon("fail")}</span><div>Return-Path CNAME does not match<p>bounce.example.com points to bounce.example.net. Bounces will not reach this instance.</p></div><button type="button" class="eg-button eg-button--sm">Fix</button></li>
<li><span class="eg-warn">${icon("warn")}</span><div>203.0.113.25 has no matching PTR<p>The HELO name is mail.example.com; reverse DNS returns nothing. Some receivers defer on this.</p></div><button type="button" class="eg-button eg-button--sm">Details</button></li>
<li><span class="eg-warn">${icon("clock")}</span><div>DMARC record pending for 2 days<p>Without DMARC, large receivers apply their own policy.</p></div><button type="button" class="eg-button eg-button--ghost eg-button--sm">Copy record</button></li>
</ul>
</div>
<div class="eg-card">
<div class="eg-card-head"><h3>Top reply codes</h3><p>24h</p></div>
<div class="eg-table-scroll"><table class="eg-table">
<thead><tr><th>Reply</th><th>Meaning</th><th class="eg-num">Count</th></tr></thead>
<tbody>
<tr><td class="eg-mono eg-ok">250 2.0.0</td><td>Accepted</td><td class="eg-muted eg-num">17,996</td></tr>
<tr><td class="eg-mono eg-warn">451 4.7.1</td><td>Greylisted</td><td class="eg-muted eg-num">212</td></tr>
<tr><td class="eg-mono eg-warn">421 4.7.0</td><td>Rate limited by receiver</td><td class="eg-muted eg-num">83</td></tr>
<tr><td class="eg-mono eg-fail">550 5.1.1</td><td>Mailbox does not exist</td><td class="eg-muted eg-num">96</td></tr>
<tr><td class="eg-mono eg-fail">554 5.7.1</td><td>Rejected by policy</td><td class="eg-muted eg-num">15</td></tr>
</tbody>
</table></div>
</div>
</div>
</div>
</div>`,
};
