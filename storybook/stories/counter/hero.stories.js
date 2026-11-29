import { postmark, stamp } from "../lib.js";

export default {
  title: "Counter/Home page hero",
  parameters: { stage: "flush" },
};

export const Hero = {
  render: () => `<div class="eg-airmail"></div><div style="padding: 32px 40px">
<section class="eg-hero">
<div>
<span class="eg-eyebrow">Open source / self-hosted email</span>
<h1 class="eg-display">Run your own <em>post office.</em></h1>
<p class="eg-lead">Infrastructure and developer tools for people who send their own email. Every exchange on the wire, timed and explained.</p>
<div class="eg-actions"><a class="eg-button eg-button--primary" href="#top">Browse the tools</a><a class="eg-button" href="#top">Read the docs</a></div>
<div class="eg-install"><span class="eg-prompt" aria-hidden="true">$</span><code>brew install ehloguild/tap/smtpcheck</code><button type="button" class="eg-copy" aria-label="Copy the command">Copy</button></div>
</div>
<div class="eg-hero-object">${stamp({ port: "587", caption: "Submission", name: "smtpcheck", size: "lg" })}${postmark({ top: "EHLO GUILD", bottom: "RELEASED", day: "29 NOV", year: "2026", wide: true })}</div>
</section></div>`,
};
