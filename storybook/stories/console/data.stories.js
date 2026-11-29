import { icon } from "../lib.js";

export default {
  title: "Console/Data",
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "Status badges and dots, the message table with filters, DNS records with expected and found values, and the session receipt as a timeline.",
      },
    },
  },
};

export const Status = {
  render: () => `<div class="eg-demo-pane eg-demo-row">
<span class="eg-status eg-status--ok">${icon("ok")}Delivered</span>
<span class="eg-status eg-status--warn">${icon("warn")}Deferred</span>
<span class="eg-status eg-status--fail">${icon("fail")}Returned</span>
<span class="eg-status">${icon("unknown")}Unsorted</span>
<span class="eg-status eg-status--info">${icon("clock")}Queued</span>
<span class="eg-tag">TLS 1.3</span>
<span class="eg-dot eg-dot--ok">Listening</span><span class="eg-dot eg-dot--warn">Degraded</span><span class="eg-dot eg-dot--fail">Down</span><span class="eg-dot">Not checked</span>
<span class="eg-count">214</span>
</div>`,
};

export const Table = {
  render: () => `<div class="eg-toolbar">
<div class="eg-input">${icon("search")}<input placeholder="Search recipient, message id, reply" aria-label="Search messages"><span class="eg-kbd">/</span></div>
<span class="eg-chip eg-chip--active"><b>Status</b> is Deferred<button type="button" class="eg-icon-button" aria-label="Remove filter">${icon("x")}</button></span>
<span class="eg-chip">${icon("plus")}Domain</span>
<span class="eg-chip">${icon("plus")}IP pool</span>
</div>
<div class="eg-table-box">
<div class="eg-table-scroll"><table class="eg-table">
<thead><tr><th>Recipient</th><th>Subject</th><th>Status</th><th>Reply</th><th class="eg-num">Sent</th><th class="eg-num">Attempts</th></tr></thead>
<tbody>
<tr><td class="eg-mono">ops@example.com</td><td><span class="eg-truncate">Your invoice INV-2041 is ready</span></td><td><span class="eg-status eg-status--ok">${icon("ok")}Delivered</span></td><td class="eg-muted">250 2.0.0</td><td class="eg-muted eg-num">09:41:07</td><td class="eg-muted eg-num">1</td></tr>
<tr aria-selected="true"><td class="eg-mono">billing@example.net</td><td><span class="eg-truncate">Payment failed for account 8812</span></td><td><span class="eg-status eg-status--warn">${icon("warn")}Deferred</span></td><td class="eg-muted">451 4.7.1</td><td class="eg-muted eg-num">09:40:52</td><td class="eg-muted eg-num">2</td></tr>
<tr data-state="focus"><td class="eg-mono">old@example.org</td><td><span class="eg-truncate">Reset your password</span></td><td><span class="eg-status eg-status--fail">${icon("fail")}Returned</span></td><td class="eg-muted">550 5.1.1</td><td class="eg-muted eg-num">09:38:15</td><td class="eg-muted eg-num">1</td></tr>
<tr><td class="eg-mono">team@example.com</td><td><span class="eg-truncate">Weekly delivery report</span></td><td><span class="eg-status eg-status--info">${icon("clock")}Queued</span></td><td class="eg-muted">-</td><td class="eg-muted eg-num">09:37:59</td><td class="eg-muted eg-num">0</td></tr>
<tr><td class="eg-mono">new@example.com</td><td><span class="eg-truncate">Confirm your address</span></td><td><span class="eg-status">${icon("unknown")}Unsorted</span></td><td class="eg-muted">-</td><td class="eg-muted eg-num">09:37:41</td><td class="eg-muted eg-num">0</td></tr>
</tbody>
</table></div>
<div class="eg-table-foot"><span>1-25 of 18,402</span><span class="eg-demo-row" style="gap: 8px"><span class="eg-kbd">J</span><span class="eg-kbd">K</span> move <span class="eg-kbd">Enter</span> open <button type="button" class="eg-button eg-button--sm">Previous</button><button type="button" class="eg-button eg-button--sm">Next</button></span></div>
</div>`,
};

export const DnsRecords = {
  name: "DNS records",
  render: () => `<div class="eg-card">
<div class="eg-card-head"><h3>${icon("globe")}example.com</h3><span class="eg-status eg-status--warn">${icon("warn")}2 of 4 verified</span></div>
<div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>SPF</b><span>TXT @</span></div><dl class="eg-kv"><dt>Value</dt><dd><code>v=spf1 ip4:203.0.113.25 -all</code><button type="button" class="eg-icon-button" aria-label="Copy SPF value">${icon("copy")}</button></dd></dl><span class="eg-status eg-status--ok">${icon("ok")}Verified</span></div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>DKIM</b><span>TXT eg1._domainkey</span></div><dl class="eg-kv"><dt>Value</dt><dd><code>v=DKIM1; k=ed25519; p=11qYAYKxCrfVS/7TyWQHOg7hcvPapiMlrwIaaPcHURo=</code><button type="button" class="eg-icon-button" aria-label="Copy DKIM value">${icon("copy")}</button></dd></dl><span class="eg-status eg-status--ok">${icon("ok")}Verified</span></div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>DMARC</b><span>TXT _dmarc</span></div><dl class="eg-kv"><dt>Value</dt><dd><code>v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com</code><button type="button" class="eg-icon-button" aria-label="Copy DMARC value">${icon("copy")}</button></dd><dt>Found</dt><dd>No record yet</dd></dl><span class="eg-status eg-status--warn">${icon("clock")}Pending</span></div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>Return-Path</b><span>CNAME bounce</span></div><dl class="eg-kv"><dt>Expected</dt><dd><code>rp.mail.example.com</code><button type="button" class="eg-icon-button" aria-label="Copy Return-Path target">${icon("copy")}</button></dd><dt>Found</dt><dd><code data-invalid>bounce.example.net</code></dd></dl><span class="eg-status eg-status--fail">${icon("fail")}Mismatch</span></div>
</div>
</div>`,
};

export const Timeline = {
  render: () => `<div class="eg-card">
<div class="eg-card-head"><h3>billing@example.net</h3><span class="eg-status eg-status--warn">${icon("warn")}Deferred</span></div>
<ol class="eg-timeline">
<li><span class="eg-timeline-mark eg-timeline-mark--ok">${icon("check")}</span><div class="eg-timeline-body"><b>Accepted from API</b><p>Message id <span class="eg-mono">01JDX4Q8ZK3V</span>, key <span class="eg-mono">prod-billing</span></p></div><time>09:40:51.204</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--ok">${icon("check")}</span><div class="eg-timeline-body"><b>Connected to mx.example.net:25</b><p>203.0.113.40, STARTTLS, TLS 1.3, certificate trusted</p></div><time>+182ms</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--warn">${icon("warn")}</span><div class="eg-timeline-body"><b>Recipient deferred</b><pre><span class="eg-c">C:</span> RCPT TO:&lt;billing@example.net&gt;
<span class="eg-s">S:</span> <span class="eg-warn">451 4.7.1 Greylisted, try again in 300s</span></pre></div><time>+197ms</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--pending"></span><div class="eg-timeline-body"><b>Retry 2 of 8 scheduled</b><p>Backoff 5m, then 15m, 1h. Expires after 72h.</p></div><time>09:45:52</time></li>
</ol>
</div>`,
};
