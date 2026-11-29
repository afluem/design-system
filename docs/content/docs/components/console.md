---

title: "Console kit"
weight: 12
width: wide
description: "The components of the self-hosted console, live: buttons in every state, fields, choices, status, tables, DNS records, the message timeline, feedback and the command menu."
---

The console kit is the part of `components.css` the self-hosted platform is
built from. Everything below is live and sits inside `data-layer="console"`,
as the platform does: type in the fields, flip the switches, pick a range, and
switch the theme at the bottom of the sidebar. The full overview page is in
the [showcase](../../showcase/console/).

{{< example source="false" label="The console kit, live" >}}
<div class="eg-demo" data-layer="console">
<div class="eg-demo-group">
<p class="eg-demo-label">Buttons: one primary per view, verb first, 28, 32 or 40 high</p>
<div class="eg-demo-pane"><div class="eg-demo-matrix"><span class="eg-demo-label"></span><span class="eg-demo-label">Default</span><span class="eg-demo-label">Hover</span><span class="eg-demo-label">Pressed</span><span class="eg-demo-label">Focus</span><span class="eg-demo-label">Disabled</span><span class="eg-demo-label">Loading</span>
<span class="eg-demo-label">secondary</span><button type="button" class="eg-button">Export</button><button type="button" class="eg-button" data-state="hover">Export</button><button type="button" class="eg-button" data-state="active">Export</button><button type="button" class="eg-button" data-state="focus">Export</button><button type="button" class="eg-button" disabled>Export</button><button type="button" class="eg-button" aria-busy="true"><span class="eg-spinner"></span>Export</button>
<span class="eg-demo-label">primary</span><button type="button" class="eg-button eg-button--primary">Send</button><button type="button" class="eg-button eg-button--primary" data-state="hover">Send</button><button type="button" class="eg-button eg-button--primary" data-state="active">Send</button><button type="button" class="eg-button eg-button--primary" data-state="focus">Send</button><button type="button" class="eg-button eg-button--primary" disabled>Send</button><button type="button" class="eg-button eg-button--primary" aria-busy="true"><span class="eg-spinner"></span>Send</button>
<span class="eg-demo-label">ghost</span><button type="button" class="eg-button eg-button--ghost">Cancel</button><button type="button" class="eg-button eg-button--ghost" data-state="hover">Cancel</button><button type="button" class="eg-button eg-button--ghost" data-state="active">Cancel</button><button type="button" class="eg-button eg-button--ghost" data-state="focus">Cancel</button><button type="button" class="eg-button eg-button--ghost" disabled>Cancel</button><button type="button" class="eg-button eg-button--ghost" aria-busy="true"><span class="eg-spinner"></span>Cancel</button>
<span class="eg-demo-label">danger</span><button type="button" class="eg-button eg-button--danger">Remove</button><button type="button" class="eg-button eg-button--danger" data-state="hover">Remove</button><button type="button" class="eg-button eg-button--danger" data-state="active">Remove</button><button type="button" class="eg-button eg-button--danger" data-state="focus">Remove</button><button type="button" class="eg-button eg-button--danger" disabled>Remove</button><button type="button" class="eg-button eg-button--danger" aria-busy="true"><span class="eg-spinner"></span>Remove</button></div></div>
<div class="eg-demo-pane eg-demo-row">
<button type="button" class="eg-button eg-button--primary eg-button--sm">{{< lucide "plus" >}}Add domain</button>
<button type="button" class="eg-button eg-button--primary">{{< lucide "send" >}}Send test message</button>
<button type="button" class="eg-button eg-button--primary eg-button--lg">Create API key</button>
<button type="button" class="eg-button">Export CSV<span class="eg-kbd">E</span></button>
<button type="button" class="eg-button eg-button--icon" aria-label="Refresh">{{< lucide "refresh" >}}</button>
<span class="eg-tooltip"><button type="button" class="eg-button eg-button--ghost eg-button--icon" aria-label="Search">{{< lucide "search" >}}</button><span class="eg-tooltip-bubble">Search<span class="eg-kbd">/</span></span></span>
</div>
</div>
<div class="eg-demo-grid">
<div class="eg-demo-group">
<p class="eg-demo-label">Fields: label above, help or error below, never both</p>
<div class="eg-demo-pane">
<div class="eg-field"><label class="eg-field-label" for="cx-f1">Sending domain <small>Required</small></label><div class="eg-input eg-input--mono" data-state="focus"><input id="cx-f1" value="mail.example.com"></div><span class="eg-field-help">The domain in the From address. Subdomains keep your root reputation separate.</span></div>
<div class="eg-field"><label class="eg-field-label" for="cx-f2">Webhook URL</label><div class="eg-input eg-input--mono"><span class="eg-input-affix">https://</span><input id="cx-f2" placeholder="hooks.example.com/mail"></div></div>
<div class="eg-field"><label class="eg-field-label" for="cx-f3">Return-Path</label><div class="eg-input eg-input--mono" data-invalid><input id="cx-f3" value="bounce.example.con" aria-invalid="true" aria-describedby="cx-f3e"></div><span class="eg-field-error" id="cx-f3e">{{< lucide "fail" >}}example.con has no MX or A record. Check the spelling of the domain.</span></div>
<div class="eg-demo-grid" style="gap: 12px">
<div class="eg-field"><label class="eg-field-label" for="cx-f4">IP pool</label><div class="eg-input eg-input--select"><select id="cx-f4"><option>transactional</option><option>marketing</option></select>{{< lucide "down" >}}</div></div>
<div class="eg-field"><label class="eg-field-label" for="cx-f5">Max rate</label><div class="eg-input eg-input--mono"><input id="cx-f5" value="600"><span class="eg-input-affix eg-input-affix--end">msg/min</span></div></div>
</div>
</div>
</div>
<div class="eg-demo-group">
<p class="eg-demo-label">Choices: switches apply at once, checkboxes wait for Save</p>
<div class="eg-demo-pane">
<label class="eg-switch"><span>Require TLS for outbound<small>Messages to servers without STARTTLS are deferred, not sent in clear text.</small></span><input type="checkbox" checked></label>
<label class="eg-switch"><span>Open tracking<small>Off by default. Adds a pixel to HTML parts.</small></span><input type="checkbox"></label>
<fieldset style="display: grid; gap: 10px; margin: 0; padding: 0; border: 0"><legend class="eg-field-label">Suppress after</legend>
<label class="eg-check"><input type="radio" name="cx-sup" checked><span>First hard bounce<small>5xx on RCPT TO. Recommended.</small></span></label>
<label class="eg-check"><input type="radio" name="cx-sup"><span>Three hard bounces in 30 days</span></label>
</fieldset>
<label class="eg-check"><input type="checkbox" checked><span>Notify postmaster@example.com when a domain fails verification</span></label>
<fieldset class="eg-segmented"><legend class="eg-sr">Range</legend><button type="button">1h</button><button type="button" aria-pressed="true">24h</button><button type="button">7d</button><button type="button">30d</button></fieldset>
</div>
</div>
</div>
<div class="eg-demo-group">
<p class="eg-demo-label">Status: badge in tables, dot where space is tight, the word always present</p>
<div class="eg-demo-pane eg-demo-row">
<span class="eg-status eg-status--ok">{{< lucide "ok" >}}Delivered</span>
<span class="eg-status eg-status--warn">{{< lucide "warn" >}}Deferred</span>
<span class="eg-status eg-status--fail">{{< lucide "fail" >}}Returned</span>
<span class="eg-status">{{< lucide "unknown" >}}Unsorted</span>
<span class="eg-status eg-status--info">{{< lucide "clock" >}}Queued</span>
<span class="eg-tag">TLS 1.3</span>
<span class="eg-dot eg-dot--ok">Listening</span><span class="eg-dot eg-dot--warn">Degraded</span><span class="eg-dot eg-dot--fail">Down</span><span class="eg-dot">Not checked</span>
<span class="eg-count">214</span>
</div>
</div>
<div class="eg-demo-group">
<p class="eg-demo-label">Data table: 40px rows, mono for machine values, selection in airmail, keyboard row outlined</p>
<div class="eg-toolbar">
<div class="eg-input">{{< lucide "search" >}}<input placeholder="Search recipient, message id, reply" aria-label="Search messages"><span class="eg-kbd">/</span></div>
<span class="eg-chip eg-chip--active"><b>Status</b> is Deferred<button type="button" class="eg-icon-button" aria-label="Remove filter">{{< lucide "x" >}}</button></span>
<span class="eg-chip">{{< lucide "plus" >}}Domain</span>
<span class="eg-chip">{{< lucide "plus" >}}IP pool</span>
</div>
<div class="eg-table-box">
<div class="eg-table-scroll"><table class="eg-table">
<thead><tr><th>Recipient</th><th>Subject</th><th>Status</th><th>Reply</th><th class="eg-num">Sent</th><th class="eg-num">Attempts</th></tr></thead>
<tbody>
<tr><td class="eg-mono">ops@example.com</td><td><span class="eg-truncate">Your invoice INV-2041 is ready</span></td><td><span class="eg-status eg-status--ok">{{< lucide "ok" >}}Delivered</span></td><td class="eg-muted">250 2.0.0</td><td class="eg-muted eg-num">09:41:07</td><td class="eg-muted eg-num">1</td></tr>
<tr aria-selected="true"><td class="eg-mono">billing@example.net</td><td><span class="eg-truncate">Payment failed for account 8812</span></td><td><span class="eg-status eg-status--warn">{{< lucide "warn" >}}Deferred</span></td><td class="eg-muted">451 4.7.1</td><td class="eg-muted eg-num">09:40:52</td><td class="eg-muted eg-num">2</td></tr>
<tr data-state="focus"><td class="eg-mono">old@example.org</td><td><span class="eg-truncate">Reset your password</span></td><td><span class="eg-status eg-status--fail">{{< lucide "fail" >}}Returned</span></td><td class="eg-muted">550 5.1.1</td><td class="eg-muted eg-num">09:38:15</td><td class="eg-muted eg-num">1</td></tr>
<tr><td class="eg-mono">team@example.com</td><td><span class="eg-truncate">Weekly delivery report</span></td><td><span class="eg-status eg-status--info">{{< lucide "clock" >}}Queued</span></td><td class="eg-muted">-</td><td class="eg-muted eg-num">09:37:59</td><td class="eg-muted eg-num">0</td></tr>
<tr><td class="eg-mono">new@example.com</td><td><span class="eg-truncate">Confirm your address</span></td><td><span class="eg-status">{{< lucide "unknown" >}}Unsorted</span></td><td class="eg-muted">-</td><td class="eg-muted eg-num">09:37:41</td><td class="eg-muted eg-num">0</td></tr>
</tbody>
</table></div>
<div class="eg-table-foot"><span>1-25 of 18,402</span><span class="eg-demo-row" style="gap: 8px"><span class="eg-kbd">J</span><span class="eg-kbd">K</span> move <span class="eg-kbd">Enter</span> open <button type="button" class="eg-button eg-button--sm">Previous</button><button type="button" class="eg-button eg-button--sm">Next</button></span></div>
</div>
</div>
<div class="eg-demo-grid">
<div class="eg-demo-group">
<p class="eg-demo-label">DNS records: expected value, what DNS returned, the verdict</p>
<div class="eg-card">
<div class="eg-card-head"><h3>{{< lucide "globe" >}}example.com</h3><span class="eg-status eg-status--warn">{{< lucide "warn" >}}2 of 4 verified</span></div>
<div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>SPF</b><span>TXT @</span></div><dl class="eg-kv"><dt>Value</dt><dd><code>v=spf1 ip4:203.0.113.25 -all</code><button type="button" class="eg-icon-button" aria-label="Copy SPF value">{{< lucide "copy" >}}</button></dd></dl><span class="eg-status eg-status--ok">{{< lucide "ok" >}}Verified</span></div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>DKIM</b><span>TXT eg1._domainkey</span></div><dl class="eg-kv"><dt>Value</dt><dd><code>v=DKIM1; k=ed25519; p=11qYAYKxCrfVS/7TyWQHOg7hcvPapiMlrwIaaPcHURo=</code><button type="button" class="eg-icon-button" aria-label="Copy DKIM value">{{< lucide "copy" >}}</button></dd></dl><span class="eg-status eg-status--ok">{{< lucide "ok" >}}Verified</span></div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>DMARC</b><span>TXT _dmarc</span></div><dl class="eg-kv"><dt>Value</dt><dd><code>v=DMARC1; p=quarantine; rua=mailto:dmarc@example.com</code><button type="button" class="eg-icon-button" aria-label="Copy DMARC value">{{< lucide "copy" >}}</button></dd><dt>Found</dt><dd>No record yet</dd></dl><span class="eg-status eg-status--warn">{{< lucide "clock" >}}Pending</span></div>
<div class="eg-dns-row"><div class="eg-dns-kind"><b>Return-Path</b><span>CNAME bounce</span></div><dl class="eg-kv"><dt>Expected</dt><dd><code>rp.mail.example.com</code><button type="button" class="eg-icon-button" aria-label="Copy Return-Path target">{{< lucide "copy" >}}</button></dd><dt>Found</dt><dd><code data-invalid>bounce.example.net</code></dd></dl><span class="eg-status eg-status--fail">{{< lucide "fail" >}}Mismatch</span></div>
</div>
</div>
</div>
<div class="eg-demo-group">
<p class="eg-demo-label">Session receipt as a timeline: a stage that never ran is absent</p>
<div class="eg-card">
<div class="eg-card-head"><h3>billing@example.net</h3><span class="eg-status eg-status--warn">{{< lucide "warn" >}}Deferred</span></div>
<ol class="eg-timeline">
<li><span class="eg-timeline-mark eg-timeline-mark--ok">{{< lucide "check" >}}</span><div class="eg-timeline-body"><b>Accepted from API</b><p>Message id <span class="eg-mono">01JDX4Q8ZK3V</span>, key <span class="eg-mono">prod-billing</span></p></div><time>09:40:51.204</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--ok">{{< lucide "check" >}}</span><div class="eg-timeline-body"><b>Connected to mx.example.net:25</b><p>203.0.113.40, STARTTLS, TLS 1.3, certificate trusted</p></div><time>+182ms</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--warn">{{< lucide "warn" >}}</span><div class="eg-timeline-body"><b>Recipient deferred</b><pre><span class="eg-c">C:</span> RCPT TO:&lt;billing@example.net&gt;
<span class="eg-s">S:</span> <span class="eg-warn">451 4.7.1 Greylisted, try again in 300s</span></pre></div><time>+197ms</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--pending"></span><div class="eg-timeline-body"><b>Retry 2 of 8 scheduled</b><p>Backoff 5m, then 15m, 1h. Expires after 72h.</p></div><time>09:45:52</time></li>
</ol>
</div>
</div>
</div>
<div class="eg-demo-grid eg-demo-grid--3">
<div class="eg-demo-group">
<p class="eg-demo-label">Alerts: inline, tied to what they describe</p>
<div class="eg-alert eg-alert--warn">{{< lucide "warn" >}}<div><p><b>Outbound port 25 looks blocked.</b></p><small>Three connects to different MX hosts timed out after 30s. Many cloud providers block 25 by default; ask yours to lift it or relay through a smarthost.</small></div></div>
<div class="eg-alert">{{< lucide "info" >}}<div><p>Verification runs every 10 minutes.</p><small>DNS changes can take up to 48 hours to reach every resolver.</small></div></div>
</div>
<div class="eg-demo-group">
<p class="eg-demo-label">Toast and dialog: toasts confirm, dialogs ask once and name the object</p>
<div class="eg-toast" role="status">{{< lucide "ok" >}}<div>Domain verified<small>example.com can send. SPF and DKIM pass.</small></div><button type="button" class="eg-icon-button" aria-label="Dismiss">{{< lucide "x" >}}</button></div>
<div class="eg-demo-scrim"><div class="eg-dialog" role="dialog" aria-labelledby="cx-dlg">
<div class="eg-dialog-body"><h3 id="cx-dlg">Remove example.com?</h3><p>Messages from this domain stop at once. 214 queued messages are returned to their senders with <span class="eg-mono">550 5.7.1</span>. DNS records stay where they are.</p>
<div class="eg-field"><label class="eg-field-label" for="cx-f6">Type example.com to confirm</label><div class="eg-input eg-input--mono"><input id="cx-f6" placeholder="example.com"></div></div></div>
<div class="eg-dialog-foot"><button type="button" class="eg-button">Cancel</button><button type="button" class="eg-button eg-button--danger">{{< lucide "trash" >}}Remove domain</button></div>
</div></div>
</div>
<div class="eg-demo-group">
<p class="eg-demo-label">Tabs and empty state: name what appears and the first step</p>
<div class="eg-demo-pane">
<nav class="eg-tabs" aria-label="Domain"><a href="#" aria-current="page">Records</a><a href="#">Messages <span class="eg-count">18k</span></a><a href="#">Suppressions</a><a href="#">Settings</a></nav>
<div class="eg-empty"><span class="eg-empty-icon">{{< lucide "ban" >}}</span><h3>No suppressions yet</h3><p>Addresses that hard bounce or complain appear here and stop receiving mail.</p><button type="button" class="eg-button eg-button--sm">{{< lucide "plus" >}}Add address</button></div>
</div>
</div>
</div>
<div class="eg-demo-group" style="justify-items: center">
<div class="eg-command" role="dialog" aria-label="Command menu example">
<div class="eg-command-input">{{< lucide "search" >}}<input value="dmarc" aria-label="Command"><span class="eg-kbd">Esc</span></div>
<div class="eg-command-group" role="listbox" aria-label="Domains"><small>Domains</small>
<div class="eg-command-item" role="option" aria-selected="true" tabindex="-1">{{< lucide "globe" >}}example.com, DMARC record<span><span class="eg-status eg-status--warn">{{< lucide "clock" >}}Pending</span></span></div>
<div class="eg-command-item" role="option" aria-selected="false" tabindex="-1">{{< lucide "globe" >}}example.net, DMARC record<span><span class="eg-status eg-status--ok">{{< lucide "ok" >}}Verified</span></span></div>
</div>
<div class="eg-command-group"><small>Go to</small>
<div class="eg-command-item">{{< lucide "activity" >}}DMARC reports<span><span class="eg-kbd">G</span>then<span class="eg-kbd">R</span></span></div>
</div>
</div>
</div>
</div>
{{< /example >}}

## Fields and choices

- The label sits above the input; help or an error sits below, never both.
- `eg-input--mono` for hosts, addresses and ids; `data-invalid` with
  `aria-invalid="true"` for an error; `eg-input-affix` for a fixed prefix or
  unit.
- Switches (`eg-switch`) apply at once; checkboxes and radios (`eg-check`)
  wait for Save. `eg-segmented` is a `fieldset` of buttons with
  `aria-pressed`.

## Table

- 40px rows; `eg-mono` and `eg-muted` cells for machine values, `eg-num` for
  right-aligned numbers.
- `aria-selected="true"` marks the selected row in airmail; the keyboard row
  takes `data-state="focus"`.
- A toolbar (`eg-toolbar`) above the table holds the search input and filter
  chips (`eg-chip`, `eg-chip--active` for an applied filter).

## Timeline

The session receipt of one message, as stages. A stage that never ran is
absent: an `eg-timeline-mark` per stage (`--ok`, `--warn`, `--fail`,
`--pending`), the command and reply in a `pre`, the time on the right.

## DNS records

Each row shows the record type and host, the expected value with a copy
button (`eg-icon-button`), what DNS returned when it differs
(`code[data-invalid]`) and a status: Verified, Pending or Mismatch.

## Feedback

- `eg-alert` is info by default; `--warn` and `--fail` follow status. A bold
  first line states the fact, a `small` line says what to do.
- `eg-toast` confirms an action on `surface-overlay`. `eg-dialog` asks once and
  names the object; a destructive dialog asks to type the name and uses
  `eg-button--danger`.
- `eg-empty` names what will appear and the first step.

## App shell

`eg-shell` puts the sidebar and the content panel on the `surface-sunken`
window. The sidebar opens with `eg-instance`, the instance name and
environment (`mail.example.com`, `self-hosted / prod`), then
`eg-search-trigger` with `Cmd K`, `eg-nav` with group labels, and `eg-health`
at the bottom: listener ports, queue, disk and version, with
`eg-health-update` when a release is available. `eg-content` is the panel,
opened by `eg-page-header` with the `page-title` and the page's actions; one
of them is primary.

Every class: [design.md](https://github.com/ehloguild/design-system/blob/main/design.md#components).
