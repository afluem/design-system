import { icon } from "../lib.js";

export default {
  title: "Console/Forms",
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "Label above, help or error below, never both. Switches apply at once; checkboxes and radios wait for Save. Type in the fields and flip the switches.",
      },
    },
  },
};

export const Fields = {
  render: () => `<div class="af-demo-pane">
<div class="af-field"><label class="af-field-label" for="sb-f1">Sending domain <small>Required</small></label><div class="af-input af-input--mono" data-state="focus"><input id="sb-f1" value="mail.example.com"></div><span class="af-field-help">The domain in the From address. Subdomains keep your root reputation separate.</span></div>
<div class="af-field"><label class="af-field-label" for="sb-f2">Webhook URL</label><div class="af-input af-input--mono"><span class="af-input-affix">https://</span><input id="sb-f2" placeholder="hooks.example.com/mail"></div></div>
<div class="af-field"><label class="af-field-label" for="sb-f3">Return-Path</label><div class="af-input af-input--mono" data-invalid><input id="sb-f3" value="bounce.example.con" aria-invalid="true" aria-describedby="sb-f3e"></div><span class="af-field-error" id="sb-f3e">${icon("fail")}example.con has no MX or A record. Check the spelling of the domain.</span></div>
<div class="af-demo-grid" style="gap: 12px">
<div class="af-field"><label class="af-field-label" for="sb-f4">IP pool</label><div class="af-input af-input--select"><select id="sb-f4"><option>transactional</option><option>marketing</option></select>${icon("down")}</div></div>
<div class="af-field"><label class="af-field-label" for="sb-f5">Max rate</label><div class="af-input af-input--mono"><input id="sb-f5" value="600"><span class="af-input-affix af-input-affix--end">msg/min</span></div></div>
</div>
</div>`,
};

export const Choices = {
  render: () => `<div class="af-demo-pane">
<label class="af-switch"><span>Require TLS for outbound<small>Messages to servers without STARTTLS are deferred, not sent in clear text.</small></span><input type="checkbox" checked></label>
<label class="af-switch"><span>Open tracking<small>Off by default. Adds a pixel to HTML parts.</small></span><input type="checkbox"></label>
<fieldset style="display: grid; gap: 10px; margin: 0; padding: 0; border: 0"><legend class="af-field-label">Suppress after</legend>
<label class="af-check"><input type="radio" name="sb-sup" checked><span>First hard bounce<small>5xx on RCPT TO. Recommended.</small></span></label>
<label class="af-check"><input type="radio" name="sb-sup"><span>Three hard bounces in 30 days</span></label>
</fieldset>
<label class="af-check"><input type="checkbox" checked><span>Notify postmaster@example.com when a domain fails verification</span></label>
<fieldset class="af-segmented"><legend class="af-sr">Range</legend><button type="button">1h</button><button type="button" aria-pressed="true">24h</button><button type="button">7d</button><button type="button">30d</button></fieldset>
</div>`,
};
