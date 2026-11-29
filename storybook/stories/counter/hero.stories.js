import { postmark, stamp } from "../lib.js";

export default {
  title: "Counter/Home page hero",
  parameters: { stage: "flush" },
};

export const Hero = {
  render: () => `<div class="af-airmail"></div><div style="padding: 32px 40px">
<section class="af-hero">
<div>
<span class="af-eyebrow">Open source / self-hosted email</span>
<h1 class="af-display">Run your own <em>post office.</em></h1>
<p class="af-lead">Infrastructure and developer tools for people who send their own email. Every exchange on the wire, timed and explained.</p>
<div class="af-actions"><a class="af-button af-button--primary" href="#top">Browse the tools</a><a class="af-button" href="#top">Read the docs</a></div>
<div class="af-install"><span class="af-prompt" aria-hidden="true">$</span><code>brew install ehloguild/tap/smtpcheck</code><button type="button" class="af-copy" aria-label="Copy the command">Copy</button></div>
</div>
<div class="af-hero-object">${stamp({ port: "587", caption: "Submission", name: "smtpcheck", size: "lg" })}${postmark({ top: "AFLUEM", bottom: "RELEASED", day: "29 NOV", year: "2026", wide: true })}</div>
</section></div>`,
};
