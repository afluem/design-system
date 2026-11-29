import { agent, icon, person } from "../lib.js";

export default {
  title: "Console/Agent chat",
  globals: { layer: "console" },
};

export const Message = {
  render: () => `<div style="max-width: 760px"><div class="af-msg">
${person("AS", "lg")}
<div>
<div class="af-msg-head"><b>Ana Souza</b><time>14:02</time></div>
<div class="af-msg-body">
<p>These are the trial sign-ups from November. Draft a welcome series that gets them to send their first campaign in the first week.</p>
<div class="af-file">
<div class="af-file-head"><span class="af-file-icon">${icon("file")}</span><div><b>trial-signups-nov.csv</b><small>1,240 rows, 6 columns, 84 KB</small></div><button type="button" class="af-button af-button--ghost af-button--sm">Preview all</button></div>
<div class="af-table-scroll" tabindex="0" role="region" aria-label="Preview of trial-signups-nov.csv"><table class="af-table">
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
</div></div>`,
};

export const Readout = {
  render: () => `<div style="max-width: 760px"><div class="af-readout">
<div class="af-readout-row"><span class="af-ok">${icon("ok")}</span><div><b>1,225 contacts ready</b><small>Of 1,240 rows, after removing the rows below.</small></div><span></span></div>
<div class="af-readout-row"><span class="af-warn">${icon("warn")}</span><div><b>12 duplicate addresses</b><small>I kept the most recent row for each address.</small></div><button type="button" class="af-button af-button--ghost af-button--sm">Review</button></div>
<div class="af-readout-row"><span class="af-fail">${icon("fail")}</span><div><b>3 invalid addresses</b><small><span class="af-mono">maria@exmaple</span>, <span class="af-mono">joao@</span> and one empty cell. Excluded.</small></div><span></span></div>
<div class="af-readout-row"><span class="af-ok">${icon("ok")}</span><div><b>6 columns mapped</b><small><span class="af-mono">first_name</span> to First name, <span class="af-mono">plan</span> to a custom field, <span class="af-mono">signed_up_at</span> to Signup date.</small></div><button type="button" class="af-button af-button--ghost af-button--sm">Edit</button></div>
<div class="af-readout-row"><span class="af-warn">${icon("warn")}</span><div><b>No consent column</b><small>I drafted onboarding emails only. A marketing send needs a consent source first.</small></div><span></span></div>
</div></div>`,
};

export const Proposal = {
  render: () => `<div style="max-width: 760px"><div class="af-proposal">
<div class="af-proposal-head"><div><h4>Welcome series</h4><p>3 emails over 7 days, 1,225 contacts</p></div><span class="af-status"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke-dasharray="3.2 3.2"/></svg>Draft</span></div>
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
</div></div>`,
};

export const Composer = {
  render: () => `<div style="max-width: 760px"><div class="af-composer">
<label class="af-sr" for="ask">Message the agent</label>
<textarea id="ask" placeholder="Ask for changes, or attach another file"></textarea>
<div class="af-composer-bar">
<button type="button" class="af-chip"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>Attach CSV</button>
<span class="af-tag">trial-signups-nov</span>
<button type="button" class="af-button af-button--primary af-button--icon" aria-label="Send">${icon("arrowup")}</button>
</div>
</div></div>`,
};
