import { CHART, SPARK } from "./console/art.js";
import { icon, viewShell } from "./lib.js";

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
<div class="af-card"><div class="af-card-head"><h3>Sources</h3><span class="af-muted" style="font-size: 12.5px">24h</span></div><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col><col style="width: 130px"><col style="width: 84px"><col style="width: 84px"><col style="width: 84px"></colgroup><thead><tr><th>Source</th><th>Kind</th><th class="af-num">Sent</th><th class="af-num">Delivered</th><th class="af-num">Returned</th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">prod-billing</a></td><td class="af-muted">API key</td><td class="af-num af-mono">14,120</td><td class="af-num af-mono">98.1%</td><td class="af-num af-mono">0.4%</td></tr><tr><td><a class="af-rowlink" href="#top">Welcome series</a></td><td class="af-muted">Journey</td><td class="af-num af-mono">1,225</td><td class="af-num af-mono">97.9%</td><td class="af-num af-mono">1.0%</td></tr><tr><td><a class="af-rowlink" href="#top">Renewal reminders</a></td><td class="af-muted">Journey</td><td class="af-num af-mono">1,087</td><td class="af-num af-mono">98.6%</td><td class="af-num af-mono">0.3%</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">smtp-relay-01</a></td><td class="af-muted">SMTP credential</td><td class="af-num af-mono">1,970</td><td class="af-num af-mono">96.2%</td><td class="af-num af-mono">1.9%</td></tr></tbody></table></div></div>
<div class="af-demo-grid">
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
<div class="af-table-scroll"><table class="af-table">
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
  render: () =>
    `${viewShell(
      "Infrastructure",
      "Messages",
      `<div class="af-page-header"><div><div class="af-crumbs">mail.example.com</div><h2>Messages</h2></div><div class="af-page-header-actions"><button type="button" class="af-button">Export CSV</button></div></div>
<div style="display: grid; gap: 10px"><div class="af-toolbar"><div class="af-input" style="width: 320px">${icon("search")}<input placeholder="Search recipient, subject or message id" aria-label="Search recipient, subject or message id"><span class="af-kbd">/</span></div><span class="af-chip">${icon("plus")}Source</span><span class="af-chip">${icon("plus")}Domain</span><span class="af-chip">${icon("plus")}IP pool</span><fieldset class="af-segmented" style="margin-left: auto"><legend class="af-sr">Range</legend><button type="button">1h</button><button type="button" aria-pressed="true">24h</button><button type="button">7d</button></fieldset></div></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col style="width: 230px"><col><col style="width: 150px"><col style="width: 120px"><col style="width: 110px"><col style="width: 100px"><col style="width: 80px"></colgroup><thead><tr><th>Recipient</th><th>Subject</th><th>Source</th><th>Status</th><th>Reply</th><th class="af-num">Time, UTC</th><th class="af-num">Tries</th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">lena@example.org</a></td><td>Welcome to Acme, Lena</td><td><span style="color: var(--af-color-ink-muted)">Welcome series</span></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">250 2.0.0</td><td class="af-num af-mono">14:31:07</td><td class="af-num af-mono">1</td></tr><tr aria-selected="true"><td><a class="af-rowlink af-mono" href="#top">ops@example.net</a></td><td>Invoice 2026-1184</td><td class="af-mono af-muted">prod-billing</td><td><span class="af-status af-status--warn">${icon("clock")}Deferred</span></td><td class="af-mono af-warn">421 4.7.0</td><td class="af-num af-mono">14:30:52</td><td class="af-num af-mono">3</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">kim@example.com</a></td><td>Your renewal is in 7 days</td><td><span style="color: var(--af-color-ink-muted)">Renewal reminders</span></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">250 2.0.0</td><td class="af-num af-mono">14:30:40</td><td class="af-num af-mono">1</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">joao@example.org</a></td><td>Invoice 2026-1183</td><td class="af-mono af-muted">prod-billing</td><td><span class="af-status af-status--fail">${icon("fail")}Returned</span></td><td class="af-mono af-fail">550 5.1.1</td><td class="af-num af-mono">14:30:18</td><td class="af-num af-mono">1</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">team@example.org</a></td><td>Weekly digest</td><td class="af-mono af-muted">smtp-relay-01</td><td><span class="af-status af-status--warn">${icon("clock")}Deferred</span></td><td class="af-mono af-warn">451 4.7.1</td><td class="af-num af-mono">14:29:55</td><td class="af-num af-mono">2</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">rafael@example.net</a></td><td>Welcome to Acme, Rafael</td><td><span style="color: var(--af-color-ink-muted)">Welcome series</span></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">250 2.0.0</td><td class="af-num af-mono">14:29:31</td><td class="af-num af-mono">1</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">mia@example.org</a></td><td>Password reset</td><td class="af-mono af-muted">prod-billing</td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">250 2.0.0</td><td class="af-num af-mono">14:29:02</td><td class="af-num af-mono">1</td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">1-25 of 18,402</span><span class="af-pager"><span class="af-kbd">J</span><span class="af-kbd">K</span><span style="min-width: 0; padding: 0 8px 0 2px; font-family: var(--af-font-family-sans)">move</span><span class="af-kbd">Enter</span><span style="min-width: 0; padding: 0 12px 0 2px; font-family: var(--af-font-family-sans)">open</span><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><a href="#top">2</a><a href="#top">3</a><span>...</span><a href="#top">737</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div>`,
    )}`,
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
  render: () =>
    `${viewShell(
      "Infrastructure",
      "Messages",
      `<div class="af-page-header"><div><div class="af-crumbs">Messages</div><h2 class="af-mono" style="font-size: 18px">ops@example.net</h2></div><div class="af-page-header-actions"><span class="af-mono af-muted" style="font-size: 12px">2 of 18,402</span><button type="button" class="af-button af-button--icon" aria-label="Previous message" aria-keyshortcuts="k">${icon("chevronup")}</button><button type="button" class="af-button af-button--icon" aria-label="Next message" aria-keyshortcuts="j">${icon("down")}</button><button type="button" class="af-button">${icon("refresh")}Retry now</button></div></div>
<nav class="af-tabs" aria-label="Message"><a href="#top" aria-current="page">Timeline</a><a href="#top">Headers</a><a href="#top">Raw</a></nav>
<div class="af-detail">
<div class="af-card"><div class="af-card-head"><h3>Invoice 2026-1184</h3><span class="af-status af-status--warn">${icon("clock")}Deferred</span></div><ol class="af-timeline"><li><span class="af-timeline-mark af-timeline-mark--ok"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span><div class="af-timeline-body"><b>Accepted from API</b><p>Key <span class='af-mono'>prod-billing</span>, message id <span class='af-mono'>01JDX4Q8ZK3V</span></p></div><time>14:28:40.118</time></li><li><span class="af-timeline-mark"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></span><div class="af-timeline-body"><b>Queued for example.net</b><p>Pool default, IP 203.0.113.26</p></div><time>14:28:40.121</time></li><li><span class="af-timeline-mark af-timeline-mark--warn"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span><div class="af-timeline-body"><b>Attempt 1: 421 4.7.0</b><p>mx1.example.net said: Too many connections from your IP. Next try in 60s.</p></div><time>14:28:41.502</time></li><li><span class="af-timeline-mark af-timeline-mark--warn"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span><div class="af-timeline-body"><b>Attempt 2: 421 4.7.0</b><p>Same reply. Next try in 120s.</p></div><time>14:29:42.030</time></li><li><span class="af-timeline-mark af-timeline-mark--warn"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span><div class="af-timeline-body"><b>Attempt 3: 421 4.7.0</b><p>Same reply. Next try at 14:33:52.</p></div><time>14:30:52.411</time></li></ol></div>
<aside class="af-panel">
<section><h4>Message</h4><dl class="af-kv" style="grid-template-columns: 84px minmax(0, 1fr)"><dt>Id</dt><dd class="af-mono">01JDX4Q8ZK3V</dd><dt>From</dt><dd class="af-mono">billing@example.com</dd><dt>To</dt><dd class="af-mono">ops@example.net</dd><dt>Size</dt><dd class="af-mono">42 KB</dd><dt>Source</dt><dd><a class="af-mono" href="#top">prod-billing</a>, API key</dd></dl></section>
<section><h4>Delivery</h4><dl class="af-kv" style="grid-template-columns: 84px minmax(0, 1fr)"><dt>MX</dt><dd class="af-mono">mx1.example.net</dd><dt>IP</dt><dd class="af-mono">203.0.113.26</dd><dt>TLS</dt><dd class="af-mono">TLS 1.3</dd><dt>DKIM</dt><dd class="af-mono">d=example.com</dd><dt>Next try</dt><dd class="af-mono">14:33:52</dd><dt>Gives up</dt><dd class="af-mono">2026-12-02 14:28</dd></dl></section>
</aside></div>`,
    )}`,
};

export const Queues = {
  render: () =>
    `${viewShell(
      "Infrastructure",
      "Queues",
      `<div class="af-page-header"><div><div class="af-crumbs">mail.example.com</div><h2>Queues</h2></div><div class="af-page-header-actions"><button type="button" class="af-button">${icon("pause")}Pause sending</button><button type="button" class="af-button af-button--primary">${icon("refresh")}Retry all now</button></div></div>
<div class="af-metrics">
<div class="af-metric"><span class="af-metric-label">${icon("layers")}Queued</span><span class="af-metric-value">214</span><span class="af-metric-delta"><span>3 destinations</span></span></div>
<div class="af-metric"><span class="af-metric-label">${icon("clock")}Oldest</span><span class="af-metric-value">18<small>m</small></span><span class="af-metric-delta"><span>partner.example</span></span></div>
<div class="af-metric"><span class="af-metric-label">${icon("refresh")}Next retry</span><span class="af-metric-value">14:32</span><span class="af-metric-delta"><span>example.org, 52</span></span></div>
<div class="af-metric"><span class="af-metric-label">${icon("fail")}Gives up after</span><span class="af-metric-value">3<small>d</small></span><span class="af-metric-delta"><span>then returns 4.4.7</span></span></div>
</div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col style="width: 200px"><col style="width: 90px"><col style="width: 120px"><col><col style="width: 90px"><col style="width: 100px"><col style="width: 52px"></colgroup><thead><tr><th>Destination</th><th class="af-num">Queued</th><th>Last reply</th><th>Reason</th><th class="af-num">Oldest</th><th class="af-num">Next try</th><th><span class='af-sr'>Actions</span></th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">example.net</a></td><td class="af-num af-mono">142</td><td class="af-mono af-warn">421 4.7.0</td><td>Rate limited by receiver</td><td class="af-num af-mono">4m</td><td class="af-num af-mono">14:33</td><td><button type="button" class="af-icon-button" aria-label="More actions for example.net">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">example.org</a></td><td class="af-num af-mono">52</td><td class="af-mono af-warn">451 4.7.1</td><td>Greylisted</td><td class="af-num af-mono">6m</td><td class="af-num af-mono">14:32</td><td><button type="button" class="af-icon-button" aria-label="More actions for example.org">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">partner.example</a></td><td class="af-num af-mono">20</td><td class="af-mono "><span class="af-muted">-</span></td><td>Connection timed out after 30s</td><td class="af-num af-mono">18m</td><td class="af-num af-mono">14:35</td><td><button type="button" class="af-icon-button" aria-label="More actions for partner.example">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">example.com</a></td><td class="af-num af-mono">0</td><td class="af-mono "><span class="af-muted">-</span></td><td><span class="af-muted">-</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td><button type="button" class="af-icon-button" aria-label="More actions for example.com">${icon("more")}</button></td></tr></tbody></table></div>
</div>`,
    )}`,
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
  render: () =>
    `${viewShell(
      "Infrastructure",
      "Domains",
      `<div class="af-page-header"><div><div class="af-crumbs">Domains</div><h2 class="af-mono" style="font-size: 18px">mail.example.com</h2></div><div class="af-page-header-actions"><span class="af-mono af-muted" style="font-size: 12px">Checked 14:30 UTC</span><button type="button" class="af-button af-button--primary">${icon("refresh")}Check DNS now</button></div></div>
<nav class="af-tabs" aria-label="Domain"><a href="#top" aria-current="page">Records <span class="af-count">2</span></a><a href="#top">Messages</a><a href="#top">Settings</a></nav>
<div class="af-card">
<div class="af-dns-row"><div class="af-dns-kind"><b>SPF</b><span>TXT @</span></div><dl class="af-kv"><dt>Expected</dt><dd><code>v=spf1 ip4:203.0.113.24/30 -all</code><button type="button" class="af-icon-button" aria-label="Copy SPF value">${icon("copy")}</button></dd></dl><span class="af-status af-status--ok">${icon("ok")}Verified</span></div>
<div class="af-dns-row"><div class="af-dns-kind"><b>DKIM</b><span>TXT af1._domainkey</span></div><dl class="af-kv"><dt>Expected</dt><dd><code>v=DKIM1; k=ed25519; p=11qYAYKxCrfVS/7TyWQHOg7hcvPapiMlrwIaaPcHURo=</code><button type="button" class="af-icon-button" aria-label="Copy DKIM value">${icon("copy")}</button></dd></dl><span class="af-status af-status--ok">${icon("ok")}Verified</span></div>
<div class="af-dns-row"><div class="af-dns-kind"><b>DMARC</b><span>TXT _dmarc</span></div><dl class="af-kv"><dt>Expected</dt><dd><code>v=DMARC1; p=quarantine; rua=mailto:dmarc@mail.example.com</code><button type="button" class="af-icon-button" aria-label="Copy DMARC value">${icon("copy")}</button></dd><dt>Found</dt><dd><code>No record</code></dd></dl><span class="af-status af-status--warn">${icon("warn")}Missing</span></div>
<div class="af-dns-row"><div class="af-dns-kind"><b>Return-Path</b><span>CNAME bounce</span></div><dl class="af-kv"><dt>Expected</dt><dd><code>mail.example.com</code><button type="button" class="af-icon-button" aria-label="Copy Return-Path value">${icon("copy")}</button></dd><dt>Found</dt><dd><code>bounce.example.net</code></dd></dl><span class="af-status af-status--fail">${icon("fail")}Mismatch</span></div>
<div class="af-dns-row"><div class="af-dns-kind"><b>MX</b><span>MX @</span></div><dl class="af-kv"><dt>Expected</dt><dd><code>10 mail.example.com</code><button type="button" class="af-icon-button" aria-label="Copy MX value">${icon("copy")}</button></dd></dl><span class="af-status af-status--ok">${icon("ok")}Verified</span></div>
</div>`,
    )}`,
};

export const IpsAndPools = {
  render: () =>
    `${viewShell(
      "Infrastructure",
      "IPs and pools",
      `<div class="af-page-header"><div><div class="af-crumbs">mail.example.com</div><h2>IPs and pools</h2></div><div class="af-page-header-actions"><button type="button" class="af-button">${icon("plus")}Add pool</button><button type="button" class="af-button af-button--primary">${icon("plus")}Add IP</button></div></div>
<div class="af-demo-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr))">
<div class="af-card"><div class="af-card-head"><h3 class="af-mono">default</h3><span class="af-muted" style="font-size: 12.5px">2 IPs, API and SMTP</span></div><dl class="af-kv" style="padding: 14px 16px; grid-template-columns: 110px minmax(0, 1fr)"><dt>Sent, 24h</dt><dd class="af-mono">17,132</dd><dt>Limit</dt><dd class="af-mono">None</dd></dl></div>
<div class="af-card"><div class="af-card-head"><h3 class="af-mono">journeys</h3><span class="af-status af-status--info">${icon("clock")}Warming, day 9 of 30</span></div><div style="display: grid; gap: 8px; padding: 14px 16px"><span class="af-progress" role="progressbar" aria-valuenow="9" aria-valuemin="0" aria-valuemax="30" aria-label="Warm-up"><span style="width: 30%"></span></span><dl class="af-kv" style="grid-template-columns: 110px minmax(0, 1fr)"><dt>Sent, 24h</dt><dd class="af-mono">1,270 of 1,500</dd><dt>Tomorrow</dt><dd class="af-mono">2,000</dd></dl></div></div>
</div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col style="width: 180px"><col style="width: 120px"><col style="width: 220px"><col><col style="width: 110px"><col style="width: 120px"><col style="width: 52px"></colgroup><thead><tr><th>IP</th><th>Pool</th><th>PTR</th><th>Status</th><th class="af-num">Sent, 24h</th><th class="af-num">Deferred</th><th><span class='af-sr'>Actions</span></th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">203.0.113.25</a></td><td class="af-mono">default</td><td class="af-mono"><span class="af-muted">-</span></td><td><span class="af-status af-status--warn">${icon("warn")}No PTR</span></td><td class="af-num af-mono">9,820</td><td class="af-num af-mono">5.0%</td><td><button type="button" class="af-icon-button" aria-label="More actions for 203.0.113.25">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">203.0.113.26</a></td><td class="af-mono">default</td><td class="af-mono">mail2.example.com</td><td><span class="af-status af-status--ok">${icon("ok")}Ok</span></td><td class="af-num af-mono">7,312</td><td class="af-num af-mono">0.4%</td><td><button type="button" class="af-icon-button" aria-label="More actions for 203.0.113.26">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">203.0.113.27</a></td><td class="af-mono">journeys</td><td class="af-mono">mail3.example.com</td><td><span class="af-status af-status--info">${icon("clock")}Warming</span></td><td class="af-num af-mono">1,270</td><td class="af-num af-mono">0.9%</td><td><button type="button" class="af-icon-button" aria-label="More actions for 203.0.113.27">${icon("more")}</button></td></tr></tbody></table></div>
</div>`,
    )}`,
};

export const Suppressions = {
  render: () =>
    `${viewShell(
      "Infrastructure",
      "Suppressions",
      `<div class="af-page-header"><div><div class="af-crumbs">mail.example.com</div><h2>Suppressions <span class="af-mono af-muted" style="font-size: 13px; font-weight: 400">1,204</span></h2></div><div class="af-page-header-actions"><button type="button" class="af-button">Export CSV</button><button type="button" class="af-button af-button--primary">${icon("plus")}Add address</button></div></div>
<div class="af-toolbar"><div class="af-input" style="width: 320px">${icon("search")}<input placeholder="Search address" aria-label="Search address"><span class="af-kbd">/</span></div><span class="af-chip">${icon("plus")}Reason</span><span class="af-chip">${icon("plus")}Source</span></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col style="width: 260px"><col style="width: 160px"><col style="width: 200px"><col><col style="width: 100px"><col style="width: 52px"></colgroup><thead><tr><th>Address</th><th>Reason</th><th>Evidence</th><th>Source</th><th class="af-num">Added</th><th><span class='af-sr'>Actions</span></th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">joao@example.org</a></td><td><span class="af-status af-status--fail">${icon("fail")}Hard bounce</span></td><td class="af-mono af-muted">550 5.1.1</td><td class="af-mono af-muted">prod-billing</td><td class="af-num af-mono">14:30</td><td><button type="button" class="af-icon-button" aria-label="More actions for joao@example.org">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">ola@example.net</a></td><td><span class="af-status af-status--fail">${icon("fail")}Hard bounce</span></td><td class="af-mono af-muted">550 5.1.1</td><td><span style="color: var(--af-color-ink-muted)">Renewal reminders</span></td><td class="af-num af-mono">28 Nov</td><td><button type="button" class="af-icon-button" aria-label="More actions for ola@example.net">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">noor@example.org</a></td><td><span class="af-status">${icon("ban")}Unsubscribed</span></td><td class="af-mono af-muted">List-Unsubscribe</td><td><span style="color: var(--af-color-ink-muted)">Product updates</span></td><td class="af-num af-mono">27 Nov</td><td><button type="button" class="af-icon-button" aria-label="More actions for noor@example.org">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">spam-trap@example.com</a></td><td><span class="af-status af-status--warn">${icon("warn")}Complaint</span></td><td class="af-mono af-muted">ARF from example.com</td><td><span style="color: var(--af-color-ink-muted)">Black Friday reminder</span></td><td class="af-num af-mono">27 Nov</td><td><button type="button" class="af-icon-button" aria-label="More actions for spam-trap@example.com">${icon("more")}</button></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">old@example.net</a></td><td><span class="af-status">${icon("ban")}Added by hand</span></td><td class="af-mono af-muted">Ana Souza</td><td><span class="af-muted">-</span></td><td class="af-num af-mono">12 Nov</td><td><button type="button" class="af-icon-button" aria-label="More actions for old@example.net">${icon("more")}</button></td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">1-25 of 1,204</span><span class="af-pager"><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><a href="#top">2</a><a href="#top">3</a><a href="#top">49</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div>
<div style="display: flex; justify-content: flex-end"><div class="af-toast" role="status" style="width: 420px">${icon("ok")}<div>Removed mia@example.org<small>Mail to this address sends again.</small></div><span style="display: flex; align-items: center; gap: 4px"><button type="button" class="af-button af-button--ghost af-button--sm">Undo</button><button type="button" class="af-icon-button" aria-label="Dismiss">${icon("x")}</button></span></div></div>`,
    )}`,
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
      `<div class="af-page-header"><div><div class="af-crumbs">Webhooks</div><h2 class="af-mono" style="font-size: 18px">https://hooks.example.com/afluem</h2></div><div class="af-page-header-actions"><button type="button" class="af-button">Send test event</button><button type="button" class="af-button">${icon("pause")}Disable</button></div></div>
<div class="af-detail" style="grid-template-columns: minmax(0, 1fr) 340px">
<div style="display: grid; gap: 12px"><div class="af-page-header"><h3 style="margin: 0; font-size: 15px; font-weight: 600">Deliveries</h3><span class="af-chip">${icon("plus")}Status</span></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col style="width: 200px"><col style="width: 110px"><col style="width: 70px"><col style="width: 70px"><col style="width: 110px"><col style="width: 110px"></colgroup><thead><tr><th>Event</th><th>Status</th><th>Code</th><th class="af-num">Attempt</th><th class="af-num">Duration</th><th class="af-num">Time, UTC</th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">message.delivered</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">200</td><td class="af-num af-mono">1</td><td class="af-num af-mono">84 ms</td><td class="af-num af-mono">14:31:07</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.deferred</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">200</td><td class="af-num af-mono">1</td><td class="af-num af-mono">91 ms</td><td class="af-num af-mono">14:30:52</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.returned</a></td><td><span class="af-status af-status--warn">${icon("refresh")}Retrying</span></td><td class="af-mono af-warn">503</td><td class="af-num af-mono">2</td><td class="af-num af-mono">30,000 ms</td><td class="af-num af-mono">14:30:18</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.delivered</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono af-ok">200</td><td class="af-num af-mono">1</td><td class="af-num af-mono">77 ms</td><td class="af-num af-mono">14:30:40</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">message.complained</a></td><td><span class="af-status af-status--fail">${icon("fail")}Failed</span></td><td class="af-mono af-fail">404</td><td class="af-num af-mono">5</td><td class="af-num af-mono">112 ms</td><td class="af-num af-mono">13:02:11</td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">1-25 of 3,912</span><span class="af-pager"><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><a href="#top">2</a><span>...</span><a href="#top">157</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div></div>
<aside class="af-panel">
<section><h4>Endpoint</h4><div class="af-panel-row"><span>Status</span><span class="af-status af-status--ok">${icon("ok")}Enabled</span></div><div class="af-panel-row"><span>Events</span><span class="af-mono" style="font-size: 12.5px">message.*</span></div><div class="af-panel-row"><span>Success, 24h</span><span class="af-mono">99.6%</span></div></section>
<section><h4>Signing secret</h4><div class="af-secret"><code>whsec_••••••••••••••••3kQe</code><button type="button" class="af-icon-button" aria-label="Reveal signing secret">${icon("eye")}</button><button type="button" class="af-icon-button" aria-label="Copy signing secret">${icon("copy")}</button></div><div class="af-panel-row"><span class="af-muted" style="font-size: 12.5px">Header <span class="af-mono">Afluem-Signature</span></span><button type="button" class="af-button af-button--ghost af-button--sm">Roll secret</button></div></section>
<section><h4>Retries</h4><div class="af-panel-row"><span>Schedule</span><span class="af-mono" style="font-size: 12.5px">5 tries over 24h</span></div><div class="af-panel-row"><span>Then</span><span>Disabled, admins notified</span></div></section>
</aside></div>`,
    )}`,
};
