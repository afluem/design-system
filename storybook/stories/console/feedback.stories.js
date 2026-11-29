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
    () => `<div class="eg-alert eg-alert--warn">${icon("warn")}<div><p><b>Outbound port 25 looks blocked.</b></p><small>Three connects to different MX hosts timed out after 30s. Many cloud providers block 25 by default; ask yours to lift it or relay through a smarthost.</small></div></div>
<div class="eg-alert">${icon("info")}<div><p>Verification runs every 10 minutes.</p><small>DNS changes can take up to 48 hours to reach every resolver.</small></div></div>`,
};

export const ToastAndDialog = {
  render:
    () => `<div class="eg-toast" role="status">${icon("ok")}<div>Domain verified<small>example.com can send. SPF and DKIM pass.</small></div><button type="button" class="eg-icon-button" aria-label="Dismiss">${icon("x")}</button></div>
<div class="eg-demo-scrim"><div class="eg-dialog" role="dialog" aria-labelledby="sb-dlg">
<div class="eg-dialog-body"><h3 id="sb-dlg">Remove example.com?</h3><p>Messages from this domain stop at once. 214 queued messages are returned to their senders with <span class="eg-mono">550 5.7.1</span>. DNS records stay where they are.</p>
<div class="eg-field"><label class="eg-field-label" for="sb-f6">Type example.com to confirm</label><div class="eg-input eg-input--mono"><input id="sb-f6" placeholder="example.com"></div></div></div>
<div class="eg-dialog-foot"><button type="button" class="eg-button">Cancel</button><button type="button" class="eg-button eg-button--danger">${icon("trash")}Remove domain</button></div>
</div></div>`,
};

export const TabsAndEmptyState = {
  render: () => `<div class="eg-demo-pane">
<nav class="eg-tabs" aria-label="Domain"><a href="#top" aria-current="page">Records</a><a href="#top">Messages <span class="eg-count">18k</span></a><a href="#top">Suppressions</a><a href="#top">Settings</a></nav>
<div class="eg-empty"><span class="eg-empty-icon">${icon("ban")}</span><h3>No suppressions yet</h3><p>Addresses that hard bounce or complain appear here and stop receiving mail.</p><button type="button" class="eg-button eg-button--sm">${icon("plus")}Add address</button></div>
</div>`,
};

export const CommandMenu = {
  render: () => `<div class="eg-command" role="dialog" aria-label="Command menu example">
<div class="eg-command-input">${icon("search")}<input value="dmarc" aria-label="Command"><span class="eg-kbd">Esc</span></div>
<div class="eg-command-group" role="listbox" aria-label="Domains"><small>Domains</small>
<div class="eg-command-item" role="option" aria-selected="true" tabindex="-1">${icon("globe")}example.com, DMARC record<span><span class="eg-status eg-status--warn">${icon("clock")}Pending</span></span></div>
<div class="eg-command-item" role="option" aria-selected="false" tabindex="-1">${icon("globe")}example.net, DMARC record<span><span class="eg-status eg-status--ok">${icon("ok")}Verified</span></span></div>
</div>
<div class="eg-command-group"><small>Go to</small>
<div class="eg-command-item">${icon("activity")}DMARC reports<span><span class="eg-kbd">G</span>then<span class="eg-kbd">R</span></span></div>
</div>
</div>`,
};
