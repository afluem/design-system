import { icon, person, settingsShell } from "./lib.js";

export default {
  title: "Screens/Settings",
  globals: { layer: "console" },
  parameters: { stage: "flush" },
};

export const Members = {
  render: () =>
    `${settingsShell(
      "Members",
      `<div class="af-page-header"><div><div class="af-crumbs">Settings</div><h2>Members <span class="af-mono af-muted" style="font-size: 13px; font-weight: 400">4</span></h2></div><div class="af-page-header-actions"><button type="button" class="af-button af-button--primary">Invite members</button></div></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col><col style="width: 110px"><col style="width: 170px"><col style="width: 150px"><col style="width: 120px"><col style="width: 52px"></colgroup>
<thead><tr><th>Member</th><th>Role</th><th>Journeys</th><th>Infrastructure</th><th>Last active</th><th><span class="af-sr">Actions</span></th></tr></thead><tbody><tr><td><span class="af-author" style="gap: 10px">${person("AS")}<span style="display: grid; line-height: 18px"><b>Ana Souza</b><span class="af-mono" style="font-size: 12px">ana@acme.example</span></span></span></td><td>Admin</td><td><span>Edit and approve</span></td><td><span>Operate</span></td><td class="af-muted">Now</td><td><button type="button" class="af-icon-button" aria-label="More actions for Ana Souza">${icon("more")}</button></td></tr><tr><td><span class="af-author" style="gap: 10px">${person("TF")}<span style="display: grid; line-height: 18px"><b>Tiago Ferraz</b><span class="af-mono" style="font-size: 12px">tiago@acme.example</span></span></span></td><td>Member</td><td><span>Edit and approve</span></td><td><span style="color: var(--af-color-ink-muted)">No access</span></td><td class="af-muted">2 hours ago</td><td><button type="button" class="af-icon-button" aria-label="More actions for Tiago Ferraz">${icon("more")}</button></td></tr><tr><td><span class="af-author" style="gap: 10px">${person("CM")}<span style="display: grid; line-height: 18px"><b>Carla Mendes</b><span class="af-mono" style="font-size: 12px">carla@acme.example</span></span></span></td><td>Member</td><td><span>Edit</span></td><td><span style="color: var(--af-color-ink-muted)">No access</span></td><td class="af-muted">Yesterday</td><td><button type="button" class="af-icon-button" aria-label="More actions for Carla Mendes">${icon("more")}</button></td></tr><tr><td><span class="af-author" style="gap: 10px">${person("DR")}<span style="display: grid; line-height: 18px"><b>Diego Rocha</b><span class="af-mono" style="font-size: 12px">diego@acme.example</span></span></span></td><td>Member</td><td><span style="color: var(--af-color-ink-muted)">No access</span></td><td><span>Operate</span></td><td class="af-muted">Now</td><td><button type="button" class="af-icon-button" aria-label="More actions for Diego Rocha">${icon("more")}</button></td></tr></tbody></table></div></div>`,
    )}`,
};

export const ApiKeyCreated = {
  parameters: {
    docs: {
      description: {
        story:
          "The key is shown once. The dialog does not close on Escape or the backdrop, and Done asks once before closing when nothing was copied.",
      },
    },
  },
  render: () =>
    `${settingsShell(
      "API keys",
      `<div class="af-page-header"><div><div class="af-crumbs">Settings</div><h2>API keys <span class="af-mono af-muted" style="font-size: 13px; font-weight: 400">5</span></h2></div><div class="af-page-header-actions"><button type="button" class="af-button af-button--primary" aria-keyshortcuts="c">Create API key</button></div></div>
<div class="af-table-box"><div class="af-table-scroll"><table class="af-table" style="table-layout: fixed"><colgroup><col><col style="width: 130px"><col style="width: 120px"><col style="width: 220px"><col style="width: 200px"><col style="width: 52px"></colgroup>
<thead><tr><th>Key</th><th>Access</th><th>Created</th><th>Expires</th><th>Last used</th><th><span class="af-sr">Actions</span></th></tr></thead><tbody><tr><td class="af-mono"><b style="font-weight: 500">prod-billing</b><br><span class="af-muted" style="font-size: 12px">afl_live_7Qm2...0aZe</span></td><td>Send only</td><td class="af-mono af-muted">2026-11-29</td><td class="af-mono">2027-02-27</td><td class="af-muted">Just now</td><td><button type="button" class="af-icon-button" aria-label="More actions for prod-billing">${icon("more")}</button></td></tr><tr><td class="af-mono"><b style="font-weight: 500">prod-billing-old</b><br><span class="af-muted" style="font-size: 12px">afl_live_Ld3x...9kQe</span></td><td>Send only</td><td class="af-mono af-muted">2026-08-30</td><td class="af-mono">2026-11-28 <span class='af-muted'>(rolled)</span></td><td class="af-muted">Through the API, 14:02</td><td><button type="button" class="af-icon-button" aria-label="More actions for prod-billing-old">${icon("more")}</button></td></tr><tr><td class="af-mono"><b style="font-weight: 500">journeys-agent</b><br><span class="af-muted" style="font-size: 12px">afl_live_Pz8a...2rVb</span></td><td>Read and send</td><td class="af-mono af-muted">2026-11-01</td><td class="af-mono">Never</td><td class="af-muted">Through MCP, 14:26</td><td><button type="button" class="af-icon-button" aria-label="More actions for journeys-agent">${icon("more")}</button></td></tr><tr><td class="af-mono"><b style="font-weight: 500">smtp-relay-01</b><br><span class="af-muted" style="font-size: 12px">afl_live_Sm1t...7wHn</span></td><td>SMTP</td><td class="af-mono af-muted">2026-06-12</td><td class="af-mono">Never</td><td class="af-muted">Through SMTP, 14:31</td><td><button type="button" class="af-icon-button" aria-label="More actions for smtp-relay-01">${icon("more")}</button></td></tr><tr><td class="af-mono"><b style="font-weight: 500">staging-tests</b><br><span class="af-muted" style="font-size: 12px">afl_live_Tq4e...5yJm</span></td><td>Send only</td><td class="af-mono af-muted">2026-10-02</td><td class="af-mono">2026-12-31</td><td class="af-muted">Never used</td><td><button type="button" class="af-icon-button" aria-label="More actions for staging-tests">${icon("more")}</button></td></tr></tbody></table></div></div>
<div style="position: absolute; inset: 0; border-radius: var(--af-radius-lg); background: color-mix(in srgb, var(--af-color-surface) 80%, transparent)"></div>
<div role="dialog" aria-modal="true" aria-labelledby="kt" style="position: absolute; top: 170px; left: 50%; translate: -50% 0; width: 480px; display: grid; background: var(--af-color-surface-overlay); border-radius: var(--af-radius-xl); box-shadow: 0 0 0 1px var(--af-color-line), var(--af-shadow-lg)">
<div style="display: grid; gap: 14px; padding: 20px 20px 16px">
<h3 id="kt" style="margin: 0; font-size: 16px; font-weight: 600">API key prod-billing created</h3>
<div style="display: flex; align-items: center; gap: 8px; padding: 10px 12px; background: var(--af-color-surface-sunken); box-shadow: inset 0 0 0 1px var(--af-color-line); border-radius: var(--af-radius-md)"><code class="af-mono" style="flex: 1; font-size: 13px; overflow-wrap: anywhere">afl_live_7Qm2Vx9KcT4pN8wR3sB6yD1fH5jL0aZe</code><button type="button" class="af-icon-button" aria-label="Copy key">${icon("copy")}</button></div>
<dl class="af-kv" style="grid-template-columns: 90px minmax(0, 1fr)"><dt>Access</dt><dd>Send only</dd><dt>Expires</dt><dd class="af-mono">2027-02-27</dd></dl>
<p style="margin: 0; font-size: 13.5px">This is the only time the key is shown.</p>
</div>
<div style="display: flex; justify-content: flex-end; gap: 8px; padding: 12px 20px; border-top: 1px solid var(--af-color-line)"><button type="button" class="af-button">Done</button><button type="button" class="af-button af-button--primary">${icon("copy")}Copy key</button></div>
</div>`,
    )}`,
};
