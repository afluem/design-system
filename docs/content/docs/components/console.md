---

title: "Console kit"
weight: 12
description: "The components of the self-hosted console: fields, tables, status, DNS records, the message timeline, feedback and the app shell, under data-layer=console."
---

The console kit is the part of `components.css` the self-hosted platform is
built from. Every example on this page sits inside `data-layer="console"`, as
the platform does; `just preview` shows the full kit and an overview page in
both themes (`?story=console-kit`, `?story=console-screen`).

## Fields

{{< example label="Fields" >}}
<div data-layer="console" style="display: grid; gap: 16px; padding: 20px; border-radius: 8px">
<div class="eg-field"><label class="eg-field-label" for="cx-domain">Sending domain <small>Required</small></label><div class="eg-input eg-input--mono"><input id="cx-domain" value="mail.example.com"></div><span class="eg-field-help">The domain in the From address.</span></div>
<div class="eg-field"><label class="eg-field-label" for="cx-rp">Return-Path</label><div class="eg-input eg-input--mono" data-invalid><input id="cx-rp" value="bounce.example.con" aria-invalid="true"></div><span class="eg-field-error">example.con has no MX or A record. Check the spelling of the domain.</span></div>
<div class="eg-field"><label class="eg-field-label" for="cx-rate">Max rate</label><div class="eg-input eg-input--mono"><input id="cx-rate" value="600"><span class="eg-input-affix eg-input-affix--end">msg/min</span></div></div>
</div>
{{< /example >}}

- The label sits above the input; help or an error sits below, never both.
- `eg-input--mono` for hosts, addresses and ids; `data-invalid` with
  `aria-invalid="true"` for an error; `eg-input-affix` for a fixed prefix or
  unit.
- Switches (`eg-switch`) apply at once; checkboxes and radios (`eg-check`)
  wait for Save. `eg-segmented` is a `fieldset` of buttons with
  `aria-pressed`.

## Table

{{< example label="Message table" >}}
<div data-layer="console" style="padding: 20px; border-radius: 8px">
<div class="eg-table-box"><div class="eg-table-scroll"><table class="eg-table">
<thead><tr><th>Recipient</th><th>Status</th><th>Reply</th><th class="eg-num">Sent</th></tr></thead>
<tbody>
<tr><td class="eg-mono">ops@example.com</td><td>{{< status status="ok" word="Delivered" >}}</td><td class="eg-muted">250 2.0.0</td><td class="eg-muted eg-num">09:41:07</td></tr>
<tr aria-selected="true"><td class="eg-mono">billing@example.net</td><td>{{< status status="warn" word="Deferred" >}}</td><td class="eg-muted">451 4.7.1</td><td class="eg-muted eg-num">09:40:52</td></tr>
<tr><td class="eg-mono">old@example.org</td><td>{{< status status="fail" word="Returned" >}}</td><td class="eg-muted">550 5.1.1</td><td class="eg-muted eg-num">09:38:15</td></tr>
</tbody></table></div>
<div class="eg-table-foot"><span>1-25 of 18,402</span><span>J and K move, Enter opens</span></div></div>
</div>
{{< /example >}}

- 40px rows; `eg-mono` and `eg-muted` cells for machine values, `eg-num` for
  right-aligned numbers.
- `aria-selected="true"` marks the selected row in airmail; the keyboard row
  takes `data-state="focus"`.
- A toolbar (`eg-toolbar`) above the table holds the search input and filter
  chips (`eg-chip`, `eg-chip--active` for an applied filter).

## Timeline

The session receipt of one message, as stages. A stage that never ran is
absent.

{{< example label="Message timeline" >}}
<div data-layer="console" style="padding: 20px; border-radius: 8px">
<div class="eg-card"><div class="eg-card-head"><h4>billing@example.net</h4>{{< status status="warn" word="Deferred" >}}</div>
<ol class="eg-timeline">
<li><span class="eg-timeline-mark eg-timeline-mark--ok"></span><div class="eg-timeline-body"><b>Connected to mx.example.net:25</b><p>203.0.113.40, STARTTLS, TLS 1.3, certificate trusted</p></div><time>+182ms</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--warn"></span><div class="eg-timeline-body"><b>Recipient deferred</b><pre><span class="eg-c">C:</span> RCPT TO:&lt;billing@example.net&gt;
<span class="eg-s">S:</span> <span class="eg-warn">451 4.7.1 Greylisted, try again in 300s</span></pre></div><time>+197ms</time></li>
<li><span class="eg-timeline-mark eg-timeline-mark--pending"></span><div class="eg-timeline-body"><b>Retry 2 of 8 scheduled</b><p>Backoff 5m, then 15m, 1h. Expires after 72h.</p></div><time>09:45:52</time></li>
</ol></div>
</div>
{{< /example >}}

## DNS records

Each row shows the record type and host, the expected value with a copy
button (`eg-icon-button`), what DNS returned when it differs
(`code[data-invalid]`) and a status: Verified, Pending or Mismatch.

## Feedback

{{< example label="Alerts" >}}
<div data-layer="console" style="display: grid; gap: 12px; padding: 20px; border-radius: 8px">
<div class="eg-alert eg-alert--warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><div><p><b>Outbound port 25 looks blocked.</b></p><small>Three connects to different MX hosts timed out after 30s.</small></div></div>
<div class="eg-alert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg><div><p>Verification runs every 10 minutes.</p><small>DNS changes can take up to 48 hours to reach every resolver.</small></div></div>
</div>
{{< /example >}}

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
