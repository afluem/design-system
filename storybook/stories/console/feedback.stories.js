import { icon } from "../lib.js";

export default {
  title: "Console/Feedback and navigation",
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "Alerts tied to what they describe, a toast that confirms, a dialog that asks once and names the object, tabs with an empty state, and the command menu.",
      },
    },
  },
};

export const Alerts = {
  render:
    () => `<div class="af-alert af-alert--warn">${icon("warn")}<div><p><b>Outbound port 25 looks blocked.</b></p><small>Three connects to different MX hosts timed out after 30s. Many cloud providers block 25 by default; ask yours to lift it or relay through a smarthost.</small></div></div>
<div class="af-alert">${icon("info")}<div><p>Verification runs every 10 minutes.</p><small>DNS changes can take up to 48 hours to reach every resolver.</small></div></div>
<div class="af-alert af-alert--fail">${icon("fail")}<div><p><b>The queue is paused: the disk is 96% full.</b></p><small>Nothing was dropped. Free space on /var/spool, then resume the queue.</small></div></div>`,
};

export const ToastAndDialog = {
  render:
    () => `<div class="af-toast" role="status">${icon("ok")}<div>Domain verified<small>example.com can send. SPF and DKIM pass.</small></div><button type="button" class="af-icon-button" aria-label="Dismiss">${icon("x")}</button></div>
<div class="af-demo-scrim"><div class="af-dialog" role="dialog" aria-labelledby="sb-dlg">
<div class="af-dialog-body"><h3 id="sb-dlg">Remove example.com?</h3><p>Messages from this domain stop at once. 214 queued messages are returned to their senders with <span class="af-mono">550 5.7.1</span>. DNS records stay where they are.</p>
<div class="af-field"><label class="af-field-label" for="sb-f6">Type example.com to confirm</label><div class="af-input af-input--mono"><input id="sb-f6" placeholder="example.com"></div></div></div>
<div class="af-dialog-foot"><button type="button" class="af-button">Cancel</button><button type="button" class="af-button af-button--danger">${icon("trash")}Remove domain</button></div>
</div></div>`,
};

export const TabsAndEmptyState = {
  render: () => `<div class="af-demo-pane">
<nav class="af-tabs" aria-label="Domain"><a href="#top" aria-current="page">Records</a><a href="#top">Messages <span class="af-count">18k</span></a><a href="#top">Suppressions</a><a href="#top">Settings</a></nav>
<div class="af-empty"><span class="af-empty-icon">${icon("ban")}</span><h3>No suppressions yet.</h3><button type="button" class="af-button af-button--sm">${icon("plus")}Add address</button></div>
</div>`,
};

export const CommandMenu = {
  render: () => `<div class="af-command" role="dialog" aria-label="Command menu example">
<div class="af-command-input">${icon("search")}<input value="dmarc" aria-label="Command"><span class="af-kbd">Esc</span></div>
<div class="af-command-group" role="listbox" aria-label="Domains"><small>Domains</small>
<div class="af-command-item" role="option" aria-selected="true" tabindex="-1">${icon("globe")}example.com, DMARC record<span><span class="af-status af-status--warn">${icon("clock")}Pending</span></span></div>
<div class="af-command-item" role="option" aria-selected="false" tabindex="-1">${icon("globe")}example.net, DMARC record<span><span class="af-status af-status--ok">${icon("ok")}Verified</span></span></div>
</div>
<div class="af-command-group"><small>Go to</small>
<div class="af-command-item">${icon("activity")}DMARC reports<span><span class="af-kbd">G</span>then<span class="af-kbd">R</span></span></div>
</div>
</div>`,
};
