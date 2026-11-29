import { postmark, stamp } from "../lib.js";

export default {
  title: "Counter/Envelope",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "One target: who sent, where to, how, and the verdict. Address labels: From, To, Via, Stage, Reply, Reason. The airmail edge is for the hero only.",
      },
    },
  },
};

export const Result = {
  render: () => `<div class="eg-envelope" style="max-width: 420px">
<dl class="eg-address"><dt>To</dt><dd>mx.example.com:25</dd><dt>Stage</dt><dd>connect</dd><dt>Reason</dt><dd>timed out after 10s; outbound 25 may be blocked</dd></dl>
<span class="eg-rubber eg-rubber--fail">Returned <code>timeout</code></span>
</div>`,
};

export const Airmail = {
  render: () => `<div class="eg-envelope eg-envelope--airmail" style="max-width: 520px">
<div class="eg-envelope-top">
<dl class="eg-address"><dt>From</dt><dd>probe.example.net</dd><dt>To</dt><dd>smtp.example.com:587</dd><dt>Via</dt><dd>STARTTLS, TLS 1.3</dd><dt>Sent</dt><dd>EHLO, STARTTLS, QUIT</dd></dl>
<div class="eg-envelope-corner">${stamp({ port: "587", name: "smtpcheck" })}${postmark({ day: "29 NOV", year: "2026" })}</div>
</div>
<span class="eg-rubber eg-rubber--ok">Delivered <code>250</code></span>
</div>`,
};
