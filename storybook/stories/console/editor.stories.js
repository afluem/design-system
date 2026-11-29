import { agent, person } from "../lib.js";

export default {
  title: "Console/Template editor",
  globals: { layer: "console" },
};

export const Editor = {
  render:
    () => `<div style="max-width: 760px"><div class="af-editor" style="--af-email-surface: #ffffff; --af-email-ink: #1f2328">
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
</div></div>`,
};
