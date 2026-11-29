import { agent, person } from "../lib.js";

export default {
  title: "Console/Journey",
  globals: { layer: "console" },
};

export const Journey = {
  render: () => `<div style="max-width: 820px"><div class="af-journey">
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
<button type="button" class="af-add" aria-label="Add a step"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg></button>
</div>
</div>

</div>
</div></div>`,
};

export const Step = {
  render: () => `<div style="max-width: 288px"><div class="af-node" style="width: 100%">
<div class="af-node-head">Wait${person("AS")}</div>
<div class="af-node-body"><b>2 days</b><small>Ana changed it from 3 days</small></div>
<div class="af-node-foot"><span class="af-node-here"><b>612</b> here now</span><span><b>613</b> passed</span></div>
</div></div>`,
};
