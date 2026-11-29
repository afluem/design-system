import { icon } from "../lib.js";

export default {
  title: "Console/Validation and preview",
  globals: { layer: "console" },
};

export const Checklist = {
  parameters: {
    docs: {
      description: {
        story:
          "A failed check blocks approval; a warning is shown to the approver and does not block.",
      },
    },
  },
  render: () => `<div style="max-width: 440px"><div class="af-panel" style="overflow: hidden">
<section style="gap: 6px">
<div class="af-panel-row"><b style="font-size: 15px; font-weight: 600"><span class="af-ok">12 passed</span>, <span class="af-warn">2 warnings</span>, 0 failed</b><button type="button" class="af-button af-button--sm"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>Run again</button></div>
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
</div></div>`,
};

export const Preview = {
  render: () => `<div class="af-preview">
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
</div>`,
};
