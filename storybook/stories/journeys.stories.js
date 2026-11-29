import { agent, icon, person, viewShell } from "./lib.js";

export default {
  title: "Screens/Journeys",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Home = {
  render: () =>
    `${viewShell(
      "Journeys",
      "Home",
      `<div class="af-page-header"><div><h2>Home</h2></div><div class="af-page-header-actions"><button type="button" class="af-button">${icon("upload")}Import contacts</button><button type="button" class="af-button af-button--primary" aria-keyshortcuts="c">${icon("chat")}Ask the agent</button></div></div>
<div class="af-alert af-alert--warn">${icon("warn")}<div><p><b>DMARC is not published for mail.example.com.</b></p><small>Large receivers apply their own policy to journey mail until it is. <a href="#top">Open in Infrastructure</a></small></div></div>
<div class="af-metrics">
<a class="af-metric" href="#top" style="text-decoration: none; color: inherit"><span class="af-metric-label">${icon("route")}Live journeys</span><span class="af-metric-value">2</span><span class="af-metric-delta"><span>1 paused, 1 draft</span></span></a>
<a class="af-metric" href="#top" style="text-decoration: none; color: inherit"><span class="af-metric-label">${icon("users")}In a journey now</span><span class="af-metric-value">1,251</span><span class="af-metric-delta"><span>of 6,480 contacts</span></span></a>
<a class="af-metric" href="#top" style="text-decoration: none; color: inherit"><span class="af-metric-label">${icon("send")}Sent, 7 days</span><span class="af-metric-value">9,812</span><span class="af-metric-delta"><span class="af-ok">+12%</span></span></a>
<a class="af-metric" href="#top" style="text-decoration: none; color: inherit"><span class="af-metric-label">${icon("ok")}Delivered, 7 days</span><span class="af-metric-value">98.4<small>%</small></span><span class="af-metric-delta"><span>139 deferred, 18 returned</span></span></a>
</div>
<div class="af-demo-grid" style="grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr)">
<div class="af-card"><div class="af-card-head"><h3>Waiting on you</h3><span class="af-count">3</span></div><ul class="af-attention"><li><span>${agent()}</span><div>Welcome to Acme, {first_name}<p>Welcome series. Requested by Ana Souza, 14:30</p></div><a class="af-button af-button--sm" href="#top">Review</a></li><li><span>${agent()}</span><div>Your first campaign in five minutes<p>Welcome series. Requested by Ana Souza, 14:30</p></div><a class="af-button af-button--sm" href="#top">Review</a></li><li><span>${agent()}</span><div>What teams send in their first week<p>Welcome series. Requested by Ana Souza, 14:30</p></div><a class="af-button af-button--sm" href="#top">Review</a></li></ul></div>
<div class="af-card"><div class="af-card-head"><h3>Agent</h3><a class="af-button af-button--ghost af-button--sm" href="#top">All chats</a></div><ul class="af-attention"><li><span>${person("AS")}</span><div>Welcome series for November trials</div><span class="af-mono af-muted" style="font-size: 12px">14:02</span></li><li><span>${person("TF")}</span><div>Win back quiet trials</div><span class="af-mono af-muted" style="font-size: 12px">Yesterday</span></li><li><span>${person("CM")}</span><div>Black Friday reminder</div><span class="af-mono af-muted" style="font-size: 12px">27 Nov</span></li></ul></div>
</div>
<div style="display: grid; gap: 12px"><div class="af-page-header"><h3 style="margin: 0; font-size: 15px; font-weight: 600">Journeys</h3><a class="af-button af-button--ghost af-button--sm" href="#top">All journeys</a></div><div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col><col style="width: 120px"><col style="width: 140px"><col style="width: 120px"><col style="width: 110px"><col style="width: 140px"></colgroup><thead><tr><th>Journey</th><th>Status</th><th class="af-num">In it now</th><th class="af-num">Sent, 7 days</th><th class="af-num">Delivered</th><th>Last change</th></tr></thead><tbody><tr><td><a class="af-rowlink" href="#top">Welcome series</a></td><td><span class="af-status af-status--ok">${icon("ok")}Live</span></td><td class="af-num af-mono">1,037</td><td class="af-num af-mono">1,650</td><td class="af-num af-mono">97.9%</td><td><span class="af-author">${agent()}<span class="af-mono">14:26</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Renewal reminders</a></td><td><span class="af-status af-status--ok">${icon("ok")}Live</span></td><td class="af-num af-mono">214</td><td class="af-num af-mono">7,610</td><td class="af-num af-mono">98.6%</td><td><span class="af-author">${person("AS")}<span class="af-mono">25 Nov</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Product updates</a></td><td><span class="af-status af-status--warn">${icon("pause")}Paused</span></td><td class="af-num af-mono">0</td><td class="af-num af-mono">552</td><td class="af-num af-mono">97.1%</td><td><span class="af-author">${person("CM")}<span class="af-mono">20 Nov</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Win back quiet trials</a></td><td><span class="af-status">${icon("unknown")}Draft</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td><span class="af-author">${person("TF")}<span class="af-mono">Yesterday</span></span></td></tr></tbody></table></div></div></div>`,
    )}`,
};

export const AgentChat = {
  render: () =>
    `${viewShell(
      "Journeys",
      "Agent",
      `<div class="af-page-header">
<div><div class="af-crumbs">Agent</div><h2>Welcome series for November trials</h2><p>Started by Ana Souza, 29 Nov 2026, 14:02 UTC</p></div>
<div class="af-page-header-actions"><button type="button" class="af-button">Share</button><a class="af-button af-button--primary" href="#top">Open journey</a></div>
</div>

<div class="af-split">
<div style="display: grid; gap: 24px; min-width: 0">
<div class="af-thread">

<div class="af-msg">
${person("AS", "lg")}
<div>
<div class="af-msg-head"><b>Ana Souza</b><time>14:02</time></div>
<div class="af-msg-body">
<p>These are the trial sign-ups from November. Draft a welcome series that gets them to send their first campaign in the first week.</p>
<div class="af-file">
<div class="af-file-head"><span class="af-file-icon">${icon("file")}</span><div><b>trial-signups-nov.csv</b><small>1,240 rows, 6 columns, 84 KB</small></div><button type="button" class="af-button af-button--ghost af-button--sm">Preview all</button></div>
<div class="af-table-scroll"><table class="af-table">
<thead><tr><th>email</th><th>first_name</th><th>company</th><th>plan</th><th>signed_up_at</th><th>country</th></tr></thead>
<tbody>
<tr><td class="af-mono">lena@example.org</td><td>Lena</td><td>Northfield</td><td class="af-mono">trial</td><td class="af-mono af-muted">2026-11-03</td><td class="af-mono">DE</td></tr>
<tr><td class="af-mono">rafael@example.net</td><td>Rafael</td><td>Casa Lume</td><td class="af-mono">trial</td><td class="af-mono af-muted">2026-11-04</td><td class="af-mono">BR</td></tr>
<tr><td class="af-mono">kim@example.com</td><td>Kim</td><td>Orbit Labs</td><td class="af-mono">trial</td><td class="af-mono af-muted">2026-11-04</td><td class="af-mono">US</td></tr>
</tbody>
</table></div>
</div>
</div>
</div>
</div>

<div class="af-msg">
${agent("lg")}
<div>
<div class="af-msg-head"><b>Agent</b><time>14:02</time></div>
<div class="af-msg-body">
<p>I read the file before drafting anything. This is what I found.</p>
<div class="af-readout">
<div class="af-readout-row"><span class="af-ok">${icon("ok")}</span><div><b>1,225 contacts ready</b><small>Of 1,240 rows, after removing the rows below.</small></div><span></span></div>
<div class="af-readout-row"><span class="af-warn">${icon("warn")}</span><div><b>12 duplicate addresses</b><small>I kept the most recent row for each address.</small></div><button type="button" class="af-button af-button--ghost af-button--sm">Review</button></div>
<div class="af-readout-row"><span class="af-fail">${icon("fail")}</span><div><b>3 invalid addresses</b><small><span class="af-mono">maria@exmaple</span>, <span class="af-mono">joao@</span> and one empty cell. Excluded.</small></div><span></span></div>
<div class="af-readout-row"><span class="af-ok">${icon("ok")}</span><div><b>6 columns mapped</b><small><span class="af-mono">first_name</span> to First name, <span class="af-mono">plan</span> to a custom field, <span class="af-mono">signed_up_at</span> to Signup date.</small></div><button type="button" class="af-button af-button--ghost af-button--sm">Edit</button></div>
<div class="af-readout-row"><span class="af-warn">${icon("warn")}</span><div><b>No consent column</b><small>I drafted onboarding emails only. A marketing send needs a consent source first.</small></div><span></span></div>
</div>
<p>Here is the plan. Nothing sends until a person approves each email.</p>
<div class="af-proposal">
<div class="af-proposal-head"><div><h4>Welcome series</h4><p>3 emails over 7 days, 1,225 contacts</p></div><span class="af-status">${icon("unknown")}Draft</span></div>
<ol class="af-steps">
<li><span class="af-step-kind">Trigger</span><span>Imported from <span class="af-mono">trial-signups-nov.csv</span></span><span></span></li>
<li><span class="af-step-kind">Send</span><span>Welcome to Acme, {first_name}</span><span class="af-author">${agent()}Draft</span></li>
<li><span class="af-step-kind">Wait</span><span>2 days</span><span></span></li>
<li><span class="af-step-kind">Branch</span><span>Sent a campaign? Yes: leave the series</span><span></span></li>
<li><span class="af-step-kind">Send</span><span>Your first campaign in five minutes</span><span class="af-author">${agent()}Draft</span></li>
<li><span class="af-step-kind">Wait</span><span>5 days</span><span></span></li>
<li><span class="af-step-kind">Send</span><span>What teams send in their first week</span><span class="af-author">${agent()}Draft</span></li>
</ol>
<div class="af-proposal-foot"><a class="af-button af-button--primary af-button--sm" href="#top">Open the journey</a><a class="af-button af-button--sm" href="#top">Review emails</a><small>3 emails need approval</small></div>
</div>
</div>
</div>
</div>

</div>

<div class="af-composer">
<label class="af-sr" for="ask">Message the agent</label>
<textarea id="ask" placeholder="Ask for changes, or attach another file"></textarea>
<div class="af-composer-bar">
<button type="button" class="af-chip">${icon("attach")}Attach CSV</button>
<span class="af-tag">trial-signups-nov</span>
<button type="button" class="af-button af-button--primary af-button--icon" aria-label="Send">${icon("arrowup")}</button>
</div>
</div>
</div>

<aside class="af-panel" aria-label="Made in this conversation">
<section>
<h4>Made here</h4>
<div class="af-panel-row"><span>Contact list<br><small class="af-panel-note">Trial sign-ups, November</small></span><span class="af-author">${agent()}1,225</span></div>
<div class="af-panel-row"><span>Journey<br><small class="af-panel-note">Welcome series</small></span><span class="af-status">${icon("unknown")}Draft</span></div>
<div class="af-panel-row"><span>Templates<br><small class="af-panel-note">3 emails</small></span><span class="af-status">${icon("unknown")}Draft</span></div>
</section>
<section>
<h4>Waiting on a person</h4>
<div class="af-panel-row"><span>Approve 3 emails</span><a class="af-button af-button--sm" href="#top">Review</a></div>
<div class="af-panel-row"><span>Add a consent source<br><small class="af-panel-note">Needed before any marketing send</small></span><button type="button" class="af-button af-button--ghost af-button--sm">Add</button></div>
</section>

</aside>
</div>`,
    )}`,
};

export const TemplateReview = {
  render: () =>
    `${viewShell(
      "Journeys",
      "Templates",
      `<div class="af-page-header">
<div><div class="af-crumbs">Templates / Welcome series</div><h2>Welcome to Acme, {first_name}</h2><p>Email 1 of 3, version 3. <span class="af-status af-status--info" style="margin-left: 6px; vertical-align: 1px">${icon("clock")}In review</span></p></div>
<div class="af-page-header-actions"><button type="button" class="af-button">Request changes</button><button type="button" class="af-button af-button--primary">${icon("check")}Approve version 3</button></div>
</div>

<nav class="af-tabs" aria-label="Template"><a href="#top" aria-current="page">Content</a><a href="#top">Validation <span class="af-count">2</span></a><a href="#top">Versions <span class="af-count">3</span></a><a href="#top">Plain text</a></nav>

<div class="af-split">
<div class="af-editor" style="--af-email-surface: #ffffff; --af-email-ink: #1f2328">
<div class="af-editor-row"><span>${person("AS")}</span>
<div class="af-email-meta" style="border-radius: 6px 6px 0 0"><div><span>Subject</span> Welcome to Acme, {first_name}</div><div><span>Preview</span> Your first campaign is five minutes away.</div><div><span>From</span> Acme &lt;hello@mail.example.com&gt;</div></div>
</div>
<div class="af-editor-row"><span>${agent()}</span>
<div class="af-editor-block" style="padding-top: 28px"><div style="font: 700 20px/1 Helvetica, Arial, sans-serif; letter-spacing: -0.02em">acme</div></div>
</div>
<div class="af-editor-row"><span>${agent()}</span>
<div class="af-editor-block"><h1 style="margin: 8px 0 0; font: 700 26px/32px Helvetica, Arial, sans-serif">Welcome, Lena.</h1></div>
</div>
<div class="af-editor-row"><span>${agent()}</span>
<div class="af-editor-block"><p style="margin: 0; font-size: 16px; line-height: 25px">Your trial is ready. Most teams send their first campaign on day one: import a list, pick a template, and press send.</p></div>
</div>
<div class="af-editor-row"><span>${person("AS")}</span>
<div class="af-editor-block af-editor-block--selected" style="padding-top: 16px; padding-bottom: 16px"><span style="display: inline-block; padding: 12px 22px; border-radius: 6px; background: #1f2328; color: #ffffff; font: 600 15px/1 Helvetica, Arial, sans-serif">Send your first campaign</span>
<div class="af-change" role="note">
<span class="af-author">${person("AS")}<b>Ana Souza</b> edited the agent's draft, 14:21</span>
<div class="af-diff"><del>Get started</del><ins>Send your first campaign</ins></div>
<div style="display: flex; gap: 6px"><button type="button" class="af-button af-button--sm">Restore the draft</button><button type="button" class="af-button af-button--ghost af-button--sm">Comment</button></div>
</div>
</div>
</div>
<div class="af-editor-row"><span>${agent()}</span>
<div class="af-editor-block"><p style="margin: 0; font-size: 16px; line-height: 25px">Three things help the first send land in the inbox: a verified domain, a list of people who asked to hear from you, and a subject line that says what is inside.</p></div>
</div>
<div class="af-editor-row"><span>${agent()}</span>
<div class="af-editor-block" style="padding-top: 24px; padding-bottom: 28px"><p style="margin: 0; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; line-height: 18px; color: #6b7280">Acme, 100 Example Street. You get this because you started a trial on 3 Nov 2026. <u>Unsubscribe</u></p></div>
</div>
</div>

<aside class="af-panel" aria-label="Review">
<section>
<h4>Approval</h4>
<div class="af-panel-row"><span class="af-author">${person("TF")}<b>Tiago Ferraz</b> reviewer</span><span class="af-status af-status--info">${icon("clock")}Waiting</span></div>
<div class="af-panel-row"><span class="af-author">${person("AS")}<b>Ana Souza</b> requested, 14:30</span></div>

</section>
<section>
<h4>Who wrote this version</h4>
<div class="af-share">
<div class="af-share-bar" aria-hidden="true"><span style="width: 71%"></span><span style="width: 29%"></span></div>
<div class="af-share-legend"><span class="af-author">${agent()}Agent, 5 blocks</span><span class="af-author">${person("AS")}Ana Souza, 2 blocks</span></div>
</div>
</section>
<section>
<h4>History</h4>
<ol class="af-timeline" style="padding: 0">
<li>${person("AS")}<div class="af-timeline-body"><b>Requested review</b><p>Version 3, from Tiago Ferraz</p></div><time>14:30</time></li>
<li>${agent()}<div class="af-timeline-body"><b>Shortened the intro</b><p>Version 3. Ana asked: "fewer words before the button"</p></div><time>14:26</time></li>
<li>${person("AS")}<div class="af-timeline-body"><b>Edited subject and button</b><p>Version 2</p></div><time>14:21</time></li>
<li>${agent()}<div class="af-timeline-body"><b>Drafted from the chat</b><p>Version 1, from <a href="#top">Welcome series for November trials</a></p></div><time>14:03</time></li>
</ol>
</section>
<section>
<h4>Validation</h4>
<div class="af-panel-row"><span><span class="af-ok">12 passed</span>, <span class="af-warn">2 warnings</span></span><a class="af-button af-button--sm" href="#top">Open</a></div>
</section>
</aside>
</div>`,
    )}`,
};

export const Validation = {
  render: () =>
    `${viewShell(
      "Journeys",
      "Templates",
      `<div class="af-page-header">
<div><div class="af-crumbs">Templates / Welcome series</div><h2>Welcome to Acme, {first_name}</h2><p>Email 1 of 3, version 3. <span class="af-status af-status--info" style="margin-left: 6px; vertical-align: 1px">${icon("clock")}In review</span></p></div>
<div class="af-page-header-actions"><button type="button" class="af-button">Request changes</button><button type="button" class="af-button af-button--primary">${icon("check")}Approve version 3</button></div>
</div>

<nav class="af-tabs" aria-label="Template"><a href="#top">Content</a><a href="#top" aria-current="page">Validation <span class="af-count">2</span></a><a href="#top">Versions <span class="af-count">3</span></a><a href="#top">Plain text</a></nav>

<div style="display: grid; grid-template-columns: 440px minmax(0, 1fr); gap: 20px; align-items: start">
<div class="af-panel" style="overflow: hidden">
<section style="gap: 6px">
<div class="af-panel-row"><b style="font-size: 15px; font-weight: 600"><span class="af-ok">12 passed</span>, <span class="af-warn">2 warnings</span>, 0 failed</b><button type="button" class="af-button af-button--sm">${icon("refresh")}Run again</button></div>
<p class="af-panel-note" style="margin: 0">Version 3, 14:31</p>
</section>
<div class="af-checklist-group">
<h4>Content<span>3</span></h4>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>Subject fits the inbox<small>Shown whole on mobile at 29 characters.</small></div><span>29</span></div>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>Plain-text version<small>Generated from the HTML.</small></div><span>412 chars</span></div>
<div class="af-checklist-row"><span class="af-warn">${icon("warn")}</span><div><b style="font-weight: 500">{first_name} is empty for 41 contacts</b><small>They would read "Welcome, ." Set a fallback such as "there".</small><button type="button" class="af-button af-button--sm" style="margin-top: 8px">Set fallback</button></div><span>41</span></div>
</div>
<div class="af-checklist-group">
<h4>Links and images<span>4</span></h4>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>3 links resolve<small>Each returned 200 in under 400 ms.</small></div><span>200</span></div>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>One-click unsubscribe<small>Footer link and <span class="af-mono">List-Unsubscribe-Post</span> header.</small></div><span>RFC 8058</span></div>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>Images have alt text</div><span>1 of 1</span></div>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>Images served from your domain</div><span>1 of 1</span></div>
</div>
<div class="af-checklist-group">
<h4>Deliverability<span>4</span></h4>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>From domain aligns with DKIM<small><span class="af-mono">d=mail.example.com</span></small></div><span>aligned</span></div>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>SPF and DMARC pass</div><span>p=quarantine</span></div>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>No link shorteners</div><span>0</span></div>
<div class="af-checklist-row"><span class="af-warn">${icon("warn")}</span><div><b style="font-weight: 500">HTML is 98 KB</b><small>Gmail clips messages over 102 KB. 4 KB of room left for the footer and tracking.</small></div><span>98 KB</span></div>
</div>
<div class="af-checklist-group">
<h4>Rendering<span>3</span></h4>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>Dark mode keeps the button readable</div><span>8.2:1</span></div>
<div class="af-checklist-row"><span class="af-ok">${icon("ok")}</span><div>No horizontal scroll at 320 px</div><span>320 px</span></div>
<div class="af-checklist-row" style="border-bottom: 0"><span class="af-ok">${icon("ok")}</span><div>Button is a table cell for Outlook</div><span>bulletproof</span></div>
</div>
</div>

<div class="af-preview">
<div class="af-panel-row"><fieldset class="af-segmented"><legend class="af-sr">Preview</legend><button type="button" aria-pressed="true">All</button><button type="button">Desktop</button><button type="button">Mobile</button><button type="button">Dark</button></fieldset><span class="af-panel-note">Previewing as <b style="color: var(--af-color-ink); font-weight: 500">Lena</b>, lena@example.org</span></div>
<div class="af-devices">
<div class="af-device">
<div class="af-device-frame" style="width: 600px; background: #ffffff; color: #1f2328; font-family: Helvetica, Arial, sans-serif">
<div style="padding: 28px 40px 0; font: 700 20px/1 Helvetica, Arial, sans-serif; letter-spacing: -0.02em">acme</div>
<h1 style="margin: 18px 40px 10px; font: 700 26px/32px Helvetica, Arial, sans-serif">Welcome, Lena.</h1>
<p style="margin: 0 40px; font-size: 16px; line-height: 25px">Your trial is ready. Most teams send their first campaign on day one: import a list, pick a template, and press send.</p>
<div style="padding: 20px 40px"><span style="display: inline-block; padding: 12px 22px; border-radius: 6px; background: #1f2328; color: #ffffff; font: 600 15px/1 Helvetica, Arial, sans-serif">Send your first campaign</span></div>
<p style="margin: 0 40px 28px; padding-top: 14px; border-top: 1px solid #e5e7eb; font-size: 12px; line-height: 18px; color: #6b7280">Acme, 100 Example Street. You get this because you started a trial on 3 Nov 2026. <u>Unsubscribe</u></p>
</div>
<small>Desktop, 600 px</small>
</div>
<div class="af-device">
<div class="af-device-frame af-device-frame--phone" style="width: 320px; background: #ffffff; color: #1f2328; font-family: Helvetica, Arial, sans-serif">
<div style="padding: 24px 20px 0; font: 700 18px/1 Helvetica, Arial, sans-serif; letter-spacing: -0.02em">acme</div>
<h1 style="margin: 16px 20px 8px; font: 700 22px/28px Helvetica, Arial, sans-serif">Welcome, Lena.</h1>
<p style="margin: 0 20px; font-size: 15px; line-height: 23px">Your trial is ready. Most teams send their first campaign on day one: import a list, pick a template, and press send.</p>
<div style="padding: 18px 20px"><span style="display: block; padding: 13px 0; border-radius: 6px; background: #1f2328; color: #ffffff; text-align: center; font: 600 15px/1 Helvetica, Arial, sans-serif">Send your first campaign</span></div>
<p style="margin: 0 20px 24px; padding-top: 12px; border-top: 1px solid #e5e7eb; font-size: 11.5px; line-height: 17px; color: #6b7280">Acme, 100 Example Street. You get this because you started a trial on 3 Nov 2026. <u>Unsubscribe</u></p>
</div>
<small>Mobile, 320 px</small>
</div>
<div class="af-device">
<div class="af-device-frame af-device-frame--phone" style="width: 320px; background: #161616; color: #ececec; font-family: Helvetica, Arial, sans-serif">
<div style="padding: 24px 20px 0; font: 700 18px/1 Helvetica, Arial, sans-serif; letter-spacing: -0.02em">acme</div>
<h1 style="margin: 16px 20px 8px; font: 700 22px/28px Helvetica, Arial, sans-serif">Welcome, Lena.</h1>
<p style="margin: 0 20px; font-size: 15px; line-height: 23px; color: #d4d4d4">Your trial is ready. Most teams send their first campaign on day one: import a list, pick a template, and press send.</p>
<div style="padding: 18px 20px"><span style="display: block; padding: 13px 0; border-radius: 6px; background: #f2f2f2; color: #161616; text-align: center; font: 600 15px/1 Helvetica, Arial, sans-serif">Send your first campaign</span></div>
<p style="margin: 0 20px 24px; padding-top: 12px; border-top: 1px solid #333333; font-size: 11.5px; line-height: 17px; color: #a3a3a3">Acme, 100 Example Street. You get this because you started a trial on 3 Nov 2026. <u>Unsubscribe</u></p>
</div>
<small>Mobile, dark mode</small>
</div>
</div>
</div>
</div>`,
    )}`,
};

export const Journey = {
  render: () =>
    `${viewShell(
      "Journeys",
      "Journeys",
      `<div class="af-page-header">
<div><div class="af-crumbs">Journeys</div><h2>Welcome series</h2><p>Version 1, live since 29 Nov 2026, 15:10 UTC. <span class="af-status af-status--ok" style="margin-left: 6px; vertical-align: 1px">${icon("ok")}Live</span></p></div>
<div class="af-page-header-actions"><button type="button" class="af-button">Pause</button><button type="button" class="af-button">Edit as version 2</button></div>
</div>

<div class="af-split">
<div class="af-journey">
<div class="af-flow">

<div class="af-node">
<div class="af-node-head">Trigger${agent()}</div>
<div class="af-node-body"><b>Imported from a file</b><small><span class="af-mono">trial-signups-nov.csv</span>, each contact once</small></div>
<div class="af-node-foot"><span><b>1,225</b> entered</span></div>
</div>
<div class="af-edge"></div>

<div class="af-node af-node--selected">
<div class="af-node-head">Send${agent()}</div>
<div class="af-node-body"><b>Welcome to Acme, {first_name}</b><small>Version 3, approved by Tiago Ferraz</small></div>
<div class="af-node-foot"><span><b>1,225</b> sent</span><span><b>97.9%</b> delivered</span><span><b>41%</b> opened</span></div>
</div>
<div class="af-edge"></div>

<div class="af-node">
<div class="af-node-head">Wait${person("AS")}</div>
<div class="af-node-body"><b>2 days</b><small>Ana changed it from 3 days</small></div>
<div class="af-node-foot"><span class="af-node-here"><b>612</b> here now</span></div>
</div>
<div class="af-edge"></div>

<div class="af-node">
<div class="af-node-head">Branch${agent()}</div>
<div class="af-node-body"><b>Sent a campaign?</b><small>Event <span class="af-mono">campaign.sent</span> since entry</small></div>
<div class="af-node-foot"><span><b>613</b> checked</span></div>
</div>

<div class="af-branch">
<div>
<span class="af-tag af-branch-label">Yes, 188</span>
<div style="display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: var(--af-color-surface-raised); box-shadow: 0 0 0 1px var(--af-color-line-strong); font-size: 13px">Leave the series<span class="af-mono af-muted" style="font-size: 11.5px">188</span></div>
</div>
<div>
<span class="af-tag af-branch-label">No, 425</span>
<div class="af-node">
<div class="af-node-head">Send${agent()}</div>
<div class="af-node-body"><b>Your first campaign in five minutes</b><small>Version 2, approved by Tiago Ferraz</small></div>
<div class="af-node-foot"><span><b>425</b> sent</span><span><b>98.4%</b> delivered</span></div>
</div>
<div class="af-edge"></div>
<div class="af-node">
<div class="af-node-head">Wait${agent()}</div>
<div class="af-node-body"><b>5 days</b></div>
<div class="af-node-foot"><span class="af-node-here"><b>425</b> here now</span></div>
</div>
<div class="af-edge"></div>
<div class="af-node">
<div class="af-node-head">Send${agent()}</div>
<div class="af-node-body"><b>What teams send in their first week</b><small>Version 1, approved by Tiago Ferraz</small></div>
<div class="af-node-foot"><span>First send 4 Dec, 15:10</span></div>
</div>
<div class="af-edge"></div>
<button type="button" class="af-add" aria-label="Add a step">${icon("plus")}</button>
</div>
</div>

</div>
</div>

<aside class="af-panel" aria-label="Selected step">
<section>
<h4>Selected step</h4>
<div style="display: grid; gap: 2px"><b style="font-size: 15px; font-weight: 600">Send: Welcome to Acme, {first_name}</b><a href="#top" style="font-size: 13px">Open template, version 3</a></div>
<div style="display: flex; align-items: center; gap: 14px; padding: 6px 0 4px"><span class="af-rubber af-rubber--ok" style="font-size: 16px">Approved<code style="font-size: 12px">v3</code></span><span class="af-panel-note">Tiago Ferraz<br>29 Nov, 14:52</span></div>
</section>
<section>
<h4>Last 24 hours</h4>
<dl class="af-kv" style="grid-template-columns: 90px minmax(0, 1fr)">
<dt>Sent</dt><dd class="af-mono">1,225</dd>
<dt>Delivered</dt><dd class="af-mono"><span class="af-ok">1,199</span> 97.9%</dd>
<dt>Deferred</dt><dd class="af-mono"><span class="af-warn">14</span> retrying</dd>
<dt>Returned</dt><dd class="af-mono"><span class="af-fail">12</span> suppressed</dd>
<dt>Opened</dt><dd class="af-mono">502 41%</dd>
</dl>
</section>
<section>
<h4>Who shaped this journey</h4>
<ol class="af-timeline" style="padding: 0">
<li>${person("TF")}<div class="af-timeline-body"><b>Approved and started it</b><p>3 emails, version 1 of the journey</p></div><time>15:10</time></li>
<li>${person("AS")}<div class="af-timeline-body"><b>Changed the first wait</b><p>From 3 days to 2 days</p></div><time>14:40</time></li>
<li>${agent()}<div class="af-timeline-body"><b>Drafted the journey</b><p>From <a href="#top">the chat</a>, 7 steps</p></div><time>14:03</time></li>
</ol>
</section>
<section>
<h4>Ask the agent</h4>
<div class="af-composer" style="padding: 8px 10px; border-radius: var(--af-radius-lg); box-shadow: 0 0 0 1px var(--af-color-control-border)">
<label class="af-sr" for="ask-step">Ask about this step</label>
<textarea id="ask-step" style="min-height: 36px; font-size: 13.5px" placeholder="Why did 12 return?"></textarea>
</div>
</section>
</aside>
</div>`,
    )}`,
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
  render: () =>
    `${viewShell(
      "Journeys",
      "Review",
      `<div class="af-page-header"><div><h2>Review <span class="af-mono af-muted" style="font-size: 13px; font-weight: 400">3</span></h2></div><div class="af-page-header-actions"><fieldset class="af-segmented"><legend class="af-sr">Show</legend><button type="button" aria-pressed="true">Waiting on me</button><button type="button">All</button></fieldset></div></div>
<div class="af-toolbar"><div class="af-input" style="width: 320px">${icon("search")}<input placeholder="Search templates" aria-label="Search templates"><span class="af-kbd">/</span></div><span class="af-chip">${icon("plus")}Journey</span><span class="af-chip">${icon("plus")}Author</span><span class="af-chip">${icon("plus")}Checks</span></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col style="width: 44px"><col><col style="width: 70px"><col style="width: 170px"><col style="width: 150px"><col style="width: 100px"></colgroup><thead><tr><th><span class='af-sr'>Select</span></th><th>Email</th><th>By</th><th>Checks</th><th>Requested</th><th><span class='af-sr'>Open</span></th></tr></thead><tbody><tr aria-selected="true"><td><label class="af-check"><input type="checkbox" checked aria-label="Select Welcome to Acme, {first_name}"><span></span></label></td><td><a class="af-rowlink" href="#top">Welcome to Acme, {first_name}</a><br><span class="af-muted" style="font-size: 12.5px">Welcome series. Email 1, version 3</span></td><td><span class="af-author">${agent()}</span></td><td><span style="display: inline-flex; gap: 6px"><span class="af-status af-status--ok">${icon("ok")}12 ok</span><span class="af-status af-status--warn">${icon("warn")}2 warn</span></span></td><td>Ana Souza<br><span class="af-mono af-muted" style="font-size: 12px">14:30</span></td><td><a class="af-button af-button--sm" href="#top">Review</a></td></tr><tr aria-selected="true"><td><label class="af-check"><input type="checkbox" checked aria-label="Select Your first campaign in five minutes"><span></span></label></td><td><a class="af-rowlink" href="#top">Your first campaign in five minutes</a><br><span class="af-muted" style="font-size: 12.5px">Welcome series. Email 2, version 1</span></td><td><span class="af-author">${agent()}</span></td><td><span style="display: inline-flex; gap: 6px"><span class="af-status af-status--ok">${icon("ok")}14 ok</span></span></td><td>Ana Souza<br><span class="af-mono af-muted" style="font-size: 12px">14:30</span></td><td><a class="af-button af-button--sm" href="#top">Review</a></td></tr><tr><td><label class="af-check"><input type="checkbox" aria-label="Select What teams send in their first week"><span></span></label></td><td><a class="af-rowlink" href="#top">What teams send in their first week</a><br><span class="af-muted" style="font-size: 12.5px">Welcome series. Email 3, version 1</span></td><td><span class="af-author">${agent()}</span></td><td><span style="display: inline-flex; gap: 6px"><span class="af-status af-status--ok">${icon("ok")}13 ok</span><span class="af-status af-status--warn">${icon("warn")}1 warn</span></span></td><td>Ana Souza<br><span class="af-mono af-muted" style="font-size: 12px">14:30</span></td><td><a class="af-button af-button--sm" href="#top">Review</a></td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">3 waiting</span><span class="af-pager"><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div>
<div class="af-selection-bar" role="region" aria-label="Selection"><b>2 selected</b><span class="af-muted" style="font-size: 13px">No failed checks</span><span class="af-selection-actions"><button type="button" class="af-button af-button--sm">Clear</button><button type="button" class="af-button af-button--primary af-button--sm" aria-keyshortcuts="y">${icon("check")}Approve 2</button></span></div>`,
    )}`,
};

export const JourneyList = {
  render: () =>
    `${viewShell(
      "Journeys",
      "Journeys",
      `<div class="af-page-header"><div><h2>Journeys <span class="af-mono af-muted" style="font-size: 13px; font-weight: 400">5</span></h2></div><div class="af-page-header-actions"><button type="button" class="af-button">${icon("plus")}New journey</button><button type="button" class="af-button af-button--primary" aria-keyshortcuts="c">${icon("chat")}Ask the agent</button></div></div>
<div style="display: grid; gap: 10px"><div class="af-toolbar"><div class="af-input" style="width: 320px">${icon("search")}<input placeholder="Search journeys" aria-label="Search journeys"><span class="af-kbd">/</span></div><span class="af-chip">${icon("plus")}Status</span><span class="af-chip">${icon("plus")}Trigger</span><span class="af-chip">${icon("plus")}Last change by</span><fieldset class="af-segmented" style="margin-left: auto"><legend class="af-sr">Archive</legend><button type="button" aria-pressed="true">Active</button><button type="button">Archived</button></fieldset></div></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col><col style="width: 110px"><col style="width: 260px"><col style="width: 110px"><col style="width: 120px"><col style="width: 100px"><col style="width: 140px"></colgroup><thead><tr><th>Journey</th><th>Status</th><th>Trigger</th><th class="af-num">In it now</th><th class="af-num">Sent, 7 days</th><th class="af-num">Delivered</th><th>Last change</th></tr></thead><tbody><tr><td><a class="af-rowlink" href="#top">Welcome series</a></td><td><span class="af-status af-status--ok">${icon("ok")}Live</span></td><td><span style="color: var(--af-color-ink-muted)">Import, trial-signups-nov.csv</span></td><td class="af-num af-mono">1,037</td><td class="af-num af-mono">1,650</td><td class="af-num af-mono">97.9%</td><td><span class='af-author'>${agent()}<span class='af-mono'>14:26</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Renewal reminders</a></td><td><span class="af-status af-status--ok">${icon("ok")}Live</span></td><td><span style="color: var(--af-color-ink-muted)">Event, subscription.renews_in_7d</span></td><td class="af-num af-mono">214</td><td class="af-num af-mono">7,610</td><td class="af-num af-mono">98.6%</td><td><span class='af-author'>${person("AS")}<span class='af-mono'>25 Nov</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Product updates</a></td><td><span class="af-status af-status--warn">${icon("pause")}Paused</span></td><td><span style="color: var(--af-color-ink-muted)">Segment, Opted in to updates</span></td><td class="af-num af-mono">0</td><td class="af-num af-mono">552</td><td class="af-num af-mono">97.1%</td><td><span class='af-author'>${person("CM")}<span class='af-mono'>20 Nov</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Win back quiet trials</a></td><td><span class="af-status">${icon("unknown")}Draft</span></td><td><span style="color: var(--af-color-ink-muted)">Segment, No login in 14 days</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td><span class='af-author'>${person("TF")}<span class='af-mono'>Yesterday</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Black Friday reminder</a></td><td><span class="af-status">${icon("ok")}Ended</span></td><td><span style="color: var(--af-color-ink-muted)">Date, 2026-11-27 09:00 UTC</span></td><td class="af-num af-mono"><span class="af-muted">-</span></td><td class="af-num af-mono">4,118</td><td class="af-num af-mono">98.2%</td><td><span class='af-author'>${person("CM")}<span class='af-mono'>27 Nov</span></span></td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">1-5 of 5</span><span class="af-pager"><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div>`,
    )}`,
};

export const Templates = {
  render: () =>
    `${viewShell(
      "Journeys",
      "Templates",
      `<div class="af-page-header"><div><h2>Templates <span class="af-mono af-muted" style="font-size: 13px; font-weight: 400">6</span></h2></div><div class="af-page-header-actions"><button type="button" class="af-button af-button--primary">${icon("plus")}New template</button></div></div>
<div style="display: grid; gap: 10px"><div class="af-toolbar"><div class="af-input" style="width: 320px">${icon("search")}<input placeholder="Search templates" aria-label="Search templates"><span class="af-kbd">/</span></div><span class="af-chip">${icon("plus")}Status</span><span class="af-chip">${icon("plus")}Journey</span><span class="af-chip">${icon("plus")}Last change by</span></div></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col><col style="width: 180px"><col style="width: 170px"><col style="width: 60px"><col style="width: 150px"><col style="width: 140px"></colgroup><thead><tr><th>Template</th><th>Journey</th><th>Status</th><th>Version</th><th>Checks</th><th>Last change</th></tr></thead><tbody><tr><td><a class="af-rowlink" href="#top">Welcome to Acme, {first_name}</a></td><td><span style="color: var(--af-color-ink-muted)">Welcome series</span></td><td><span class="af-status af-status--info">${icon("clock")}In review</span></td><td class="af-mono">v3</td><td><span style='display: inline-flex; gap: 6px'><span class="af-status af-status--ok">${icon("ok")}12</span> <span class="af-status af-status--warn">${icon("warn")}2</span></span></td><td><span class='af-author'>${agent()}<span class='af-mono'>14:26</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Your first campaign in five minutes</a></td><td><span style="color: var(--af-color-ink-muted)">Welcome series</span></td><td><span class="af-status af-status--info">${icon("clock")}In review</span></td><td class="af-mono">v1</td><td><span style='display: inline-flex; gap: 6px'><span class="af-status af-status--ok">${icon("ok")}14</span></span></td><td><span class='af-author'>${agent()}<span class='af-mono'>14:04</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">What teams send in their first week</a></td><td><span style="color: var(--af-color-ink-muted)">Welcome series</span></td><td><span class="af-status af-status--info">${icon("clock")}In review</span></td><td class="af-mono">v1</td><td><span style='display: inline-flex; gap: 6px'><span class="af-status af-status--ok">${icon("ok")}13</span> <span class="af-status af-status--warn">${icon("warn")}1</span></span></td><td><span class='af-author'>${agent()}<span class='af-mono'>14:05</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Your renewal is in 7 days</a></td><td><span style="color: var(--af-color-ink-muted)">Renewal reminders</span></td><td><span class="af-status af-status--warn">${icon("warn")}Changes requested</span></td><td class="af-mono">v4</td><td><span style='display: inline-flex; gap: 6px'><span class="af-status af-status--fail">${icon("fail")}1</span></span></td><td><span class='af-author'>${person("CM")}<span class='af-mono'>11:05</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">Your plan renews today</a></td><td><span style="color: var(--af-color-ink-muted)">Renewal reminders</span></td><td><span class="af-status af-status--ok">${icon("ok")}Approved</span></td><td class="af-mono">v2</td><td><span style='display: inline-flex; gap: 6px'><span class="af-status af-status--ok">${icon("ok")}14</span></span></td><td><span class='af-author'>${person("AS")}<span class='af-mono'>25 Nov</span></span></td></tr><tr><td><a class="af-rowlink" href="#top">What shipped in November</a></td><td><span style="color: var(--af-color-ink-muted)">Product updates</span></td><td><span class="af-status af-status--ok">${icon("ok")}Approved</span></td><td class="af-mono">v1</td><td><span style='display: inline-flex; gap: 6px'><span class="af-status af-status--ok">${icon("ok")}14</span></span></td><td><span class='af-author'>${person("CM")}<span class='af-mono'>20 Nov</span></span></td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">1-6 of 6</span><span class="af-pager"><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div>`,
    )}`,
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
  render: () =>
    `${viewShell(
      "Journeys",
      "Contacts",
      `<div class="af-page-header"><div><h2>Contacts <span class="af-mono af-muted" style="font-size: 13px; font-weight: 400">6,480</span></h2></div><div class="af-page-header-actions"><button type="button" class="af-button">Export CSV</button><button type="button" class="af-button af-button--primary">${icon("upload")}Import contacts</button></div></div>
<div class="af-toolbar"><div class="af-input" style="width: 320px">${icon("search")}<input placeholder="Search email or name" aria-label="Search email or name"><span class="af-kbd">/</span></div><span class="af-chip">${icon("plus")}List</span><span class="af-chip">${icon("plus")}Status</span><span class="af-chip">${icon("plus")}In journey</span></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col><col style="width: 120px"><col style="width: 140px"><col style="width: 220px"><col style="width: 140px"><col style="width: 170px"></colgroup><thead><tr><th>Email</th><th>First name</th><th>Company</th><th>List</th><th>Status</th><th>In journey</th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">lena@example.org</a></td><td>Lena</td><td><span style="color: var(--af-color-ink-muted)">Northfield</span></td><td>Trial sign-ups, November</td><td><span class="af-status af-status--ok">${icon("ok")}Subscribed</span></td><td>Welcome series</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">rafael@example.net</a></td><td>Rafael</td><td><span style="color: var(--af-color-ink-muted)">Casa Lume</span></td><td>Trial sign-ups, November</td><td><span class="af-status af-status--ok">${icon("ok")}Subscribed</span></td><td>Welcome series</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">kim@example.com</a></td><td>Kim</td><td><span style="color: var(--af-color-ink-muted)">Orbit Labs</span></td><td>Customers</td><td><span class="af-status af-status--ok">${icon("ok")}Subscribed</span></td><td>Renewal reminders</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">noor@example.org</a></td><td>Noor</td><td><span style="color: var(--af-color-ink-muted)">Fernhill</span></td><td>Customers</td><td><span class="af-status">${icon("ban")}Unsubscribed</span></td><td><span class="af-muted">-</span></td></tr><tr><td><a class="af-rowlink af-mono" href="#top">ola@example.net</a></td><td>Ola</td><td><span style="color: var(--af-color-ink-muted)">Brightside</span></td><td>Customers</td><td><span class="af-status af-status--fail">${icon("fail")}Suppressed</span></td><td><span class="af-muted">-</span></td></tr></tbody></table></div>
<div class="af-table-foot"><span class="af-mono">1-25 of 6,480</span><span class="af-pager"><button type="button" class="af-button af-button--sm" disabled>Previous</button><a href="#top" aria-current="page">1</a><a href="#top">2</a><a href="#top">3</a><span>...</span><a href="#top">260</a><button type="button" class="af-button af-button--sm">Next</button></span></div></div>
<div class="af-demo-scrim" style="position: absolute; inset: 0; display: grid; place-items: start center; padding-top: 72px; border-radius: var(--af-radius-lg); background: color-mix(in srgb, var(--af-color-surface) 80%, transparent)">
<div class="af-dialog" role="dialog" aria-modal="true" aria-labelledby="imp" style="width: 560px">
<div class="af-dialog-body" style="display: grid; gap: 16px"><h3 id="imp">Import contacts</h3>
<div class="af-filedrop af-filedrop--filled"><span class="af-file-icon">${icon("file")}</span><div><b style="font-size: 13.5px; font-weight: 500">trial-signups-nov.csv</b><small>1,240 rows, 6 columns</small></div><button type="button" class="af-button af-button--ghost af-button--sm">Replace</button><button type="button" class="af-button af-button--ghost af-button--sm">Remove</button></div>
<div class="af-field"><label class="af-field-label" for="lst">Add to list</label><div class="af-input"><input id="lst" value="Trial sign-ups, November"></div></div>
<fieldset style="display: grid; gap: 8px; margin: 0; padding: 0; border: 0"><legend class="af-field-label" style="margin-bottom: 8px">Consent</legend>
<label class="af-check"><input type="radio" name="cons" checked><span>Onboarding and account mail only</span></label>
<label class="af-check"><input type="radio" name="cons"><span>Marketing, from the column <span class="af-mono">opted_in</span></span></label></fieldset>
<p style="margin: 0; font-size: 13.5px">Adds 1,225 contacts. 12 duplicates and 3 invalid addresses are skipped.</p></div>
<div class="af-dialog-foot"><button type="button" class="af-button">Cancel</button><button type="button" class="af-button af-button--primary">Import 1,225 contacts</button></div></div></div>`,
    )}`,
};
