import { agent, person } from "../lib.js";

export default {
  title: "Console/Agents and people",
  globals: { layer: "console" },
};

export const Authorship = {
  parameters: {
    docs: {
      description: {
        story:
          "A square is an agent; a circle is a person. Shape carries the meaning, so it reads without color. The avatar in an object's corner is whoever changed it last. Blocks keep their author in the editor's margin.",
      },
    },
  },
  render: () => `<div style="max-width: 480px"><div class="af-panel">
<section>
<h4>1. Authorship</h4>
<div style="display: flex; align-items: center; gap: 18px; padding: 4px 0">
${agent("lg")}
${agent()}
${person("AS", "lg")}
${person("TF")}
</div>
<div style="display: grid; gap: 4px">
<span class="af-author">${agent()}<b>Agent</b> drafted, 14:03</span>
<span class="af-author">${person("AS")}<b>Ana Souza</b> edited the agent's draft, 14:21</span>
</div>

</section>
</div></div>`,
};

export const Approval = {
  parameters: {
    docs: {
      description: {
        story:
          "Only a person approves. Approval locks a version; any later edit opens the next version and returns it to draft. The rubber stamp appears once, on the version that sends.",
      },
    },
  },
  render: () => `<div style="max-width: 480px"><div class="af-panel">
<section>
<h4>2. Approval</h4>
<div class="af-states">
<span class="af-status"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" stroke-dasharray="3.2 3.2"/></svg>Draft</span>
<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
<span class="af-status af-status--info"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>In review</span>
<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
<span class="af-status af-status--ok"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>Approved</span>
</div>
<div class="af-states"><span>or back from review:</span><span class="af-status af-status--warn"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>Changes requested</span></div>
<div style="display: flex; align-items: center; gap: 14px; padding: 8px 0 2px"><span class="af-rubber af-rubber--ok" style="font-size: 16px">Approved<code style="font-size: 12px">v3</code></span><span class="af-panel-note">Tiago Ferraz<br>29 Nov, 14:52</span></div>

</section>
</div></div>`,
};

export const ChangeNote = {
  render: () => `<div style="max-width: 360px"><div class="af-change" role="note">
<span class="af-author">${person("AS")}<b>Ana Souza</b> edited the agent's draft, 14:21</span>
<div class="af-diff"><del>Get started</del><ins>Send your first campaign</ins></div>
<div style="display: flex; gap: 6px"><button type="button" class="af-button af-button--sm">Restore the draft</button><button type="button" class="af-button af-button--ghost af-button--sm">Comment</button></div>
</div></div>`,
};

export const Limits = {
  parameters: {
    docs: {
      description: {
        story:
          "Every step names its kind (trigger, send, wait, branch), who changed it last, and its counts. The airmail dot marks contacts waiting in a step now; counts always add up across a branch.",
      },
    },
  },
  render: () => `<div style="max-width: 760px"><div class="af-panel">
<section>
<h4>4. Journey steps</h4>
<div class="af-node" style="width: 100%">
<div class="af-node-head">Wait${person("AS")}</div>
<div class="af-node-body"><b>2 days</b><small>Ana changed it from 3 days</small></div>
<div class="af-node-foot"><span class="af-node-here"><b>612</b> here now</span><span><b>613</b> passed</span></div>
</div>

</section>
</div></div>`,
};
