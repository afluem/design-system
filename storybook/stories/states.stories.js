import { icon } from "./lib.js";

export default {
  title: "Screens/States",
  globals: { layer: "console" },
};

export const NothingYet = {
  parameters: {
    docs: { description: { story: "An empty page: a title and at most one action." } },
  },
  render: () =>
    `<div style="max-width: 560px"><div class="af-empty"><span class="af-empty-icon">${icon("route")}</span><h3>No journeys yet.</h3><button type="button" class="af-button af-button--primary af-button--sm">${icon("chat")}Ask the agent</button></div></div>`,
};

export const NoMatch = {
  parameters: {
    docs: {
      description: { story: "A search or filter with no result: the query and Clear filters." },
    },
  },
  render: () =>
    `<div style="max-width: 560px"><div class="af-empty"><span class="af-empty-icon">${icon("search")}</span><h3>No message matches "lena@exmaple.org".</h3><button type="button" class="af-button af-button--sm">Clear filters</button></div></div>`,
};

export const LoadError = {
  parameters: {
    docs: {
      description: { story: "What did not load, that nothing was changed, a reference and Retry." },
    },
  },
  render: () =>
    `<div style="max-width: 560px"><div class="af-empty"><span class="af-empty-icon">${icon("cloudoff")}</span><h3>Messages did not load.</h3><p>Nothing was changed. Reference <span class="af-mono">req_8fK2mQ</span></p><button type="button" class="af-button af-button--sm">${icon("refresh")}Retry</button></div></div>`,
};

export const Pending = {
  parameters: {
    docs: {
      description: {
        story:
          "Rows already on screen stay at 60% with aria-busy while new rows load. No spinner, no skeleton.",
      },
    },
  },
  render: () =>
    `<div style="max-width: 560px"><div data-density="dense" aria-busy="true"><div class="af-table-box af-pending"><div class="af-table-scroll"><table class="af-table af-table--fixed" style="--af-table-min: 420px"><colgroup><col><col style="width: 110px"><col style="width: 100px"><col style="width: 90px"></colgroup><thead><tr><th>Recipient</th><th>Status</th><th>Reply</th><th class="af-num">Time</th></tr></thead><tbody><tr><td><a class="af-rowlink af-mono" href="#top">lena@example.org</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono">250 2.0.0</td><td class="af-num af-mono">14:31:07</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">ops@example.net</a></td><td><span class="af-status af-status--warn">${icon("clock")}Deferred</span></td><td class="af-mono">421 4.7.0</td><td class="af-num af-mono">14:30:52</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">kim@example.com</a></td><td><span class="af-status af-status--ok">${icon("ok")}Delivered</span></td><td class="af-mono">250 2.0.0</td><td class="af-num af-mono">14:30:40</td></tr><tr><td><a class="af-rowlink af-mono" href="#top">joao@example.org</a></td><td><span class="af-status af-status--fail">${icon("fail")}Returned</span></td><td class="af-mono">550 5.1.1</td><td class="af-num af-mono">14:30:18</td></tr></tbody></table></div></div></div></div>`,
};

export const NoAccess = {
  parameters: {
    docs: {
      description: { story: "A view the person cannot open: what is missing and whom to ask." },
    },
  },
  render: () =>
    `<div style="max-width: 560px"><div class="af-empty"><span class="af-empty-icon">${icon("lock")}</span><h3>Infrastructure is not part of your access.</h3><p>Ask an admin of Acme: Ana Souza.</p></div></div>`,
};

export const DisabledWithReason = {
  parameters: {
    docs: {
      description: {
        story: "A disabled control carries its reason when nothing else on the page shows it.",
      },
    },
  },
  render: () =>
    `<div style="max-width: 560px"><div style="display: grid; justify-items: start; gap: 10px"><span class="af-tooltip" style="display: inline-flex"><button type="button" class="af-button af-button--primary" disabled aria-describedby="why">${icon("check")}Approve version 3</button></span><span class="af-text-caption" id="why" role="tooltip" style="max-width: 300px; padding: 8px 10px; background: var(--af-color-ink); color: var(--af-color-ink-inverse); border-radius: var(--af-radius-md)">You can edit, not approve. Ask Tiago Ferraz or Ana Souza.</span></div></div>`,
};

export const ToastWithUndo = {
  parameters: {
    docs: {
      description: {
        story: "A toast names what happened and offers Undo when the action can be undone.",
      },
    },
  },
  render: () =>
    `<div style="max-width: 560px"><div class="af-toast" role="status">${icon("ok")}<div>Approved 2 emails<small>Welcome series sends them from the next contact on.</small></div><span style="display: flex; align-items: center; gap: 4px"><button type="button" class="af-button af-button--ghost af-button--sm">Undo</button><button type="button" class="af-icon-button" aria-label="Dismiss">${icon("x")}</button></span></div></div>`,
};

export const ShortcutsDialog = {
  parameters: {
    docs: {
      description: {
        story: "? opens the list. The switch turns every single-key shortcut off (WCAG 2.1.4).",
      },
    },
  },
  render:
    () => `<div style="max-width: 560px"><div class="af-dialog" role="dialog" aria-labelledby="ks" style="width: 100%; max-width: 520px; box-shadow: 0 0 0 1px var(--af-color-line)"><div class="af-dialog-body" style="display: grid; gap: 14px"><h3 id="ks">Keyboard shortcuts</h3>
<dl class="af-shortcut-list"><dt>Go to a page</dt><dd><span class="af-kbd">G</span> then a letter</dd><dt>Command menu</dt><dd><span class="af-kbd">Cmd K</span></dd><dt>Ask the agent</dt><dd><span class="af-kbd">C</span></dd><dt>Search this page</dt><dd><span class="af-kbd">/</span></dd><dt>Next and previous row</dt><dd><span class="af-kbd">J</span><span class="af-kbd">K</span></dd><dt>Open the row</dt><dd><span class="af-kbd">Enter</span></dd><dt>Approve the selection, in Review</dt><dd><span class="af-kbd">Y</span></dd><dt>Close</dt><dd><span class="af-kbd">Esc</span></dd></dl></div>
<div class="af-dialog-foot" style="justify-content: space-between"><label class="af-switch" style="flex: 1"><span>Keyboard shortcuts</span><span class="af-muted af-text-label" style="margin-left: auto; margin-right: 10px">On</span><input type="checkbox" checked></label></div></div></div>`,
};
