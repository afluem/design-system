import { createElement } from "react";
import { agent, icon, person, viewShell } from "./lib.js";
import { AgentChatScreen, JourneyScreen } from "./screens/agent.tsx";
import { ContactsImportScreen, HomeScreen } from "./screens/home.tsx";
import { JourneyListScreen, ReviewScreen, TemplatesScreen } from "./screens/lists.tsx";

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

<div class="af-columns" style="--af-columns: 440px minmax(0, 1fr)">
<div class="af-panel" style="overflow: hidden">
<section style="gap: 6px">
<div class="af-panel-row"><b class="af-text-heading"><span class="af-ok">12 passed</span>, <span class="af-warn">2 warnings</span>, 0 failed</b><button type="button" class="af-button af-button--sm">${icon("refresh")}Run again</button></div>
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
