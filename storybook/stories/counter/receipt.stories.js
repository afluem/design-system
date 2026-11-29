export default {
  title: "Counter/Session receipt",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The signature: every tool prints its exchange like a counter receipt. `C:` is what the tool sent, `S:` what the server replied, timings in a right column, the total under a dashed rule, a torn edge. A stage that never ran is absent, not zero.",
      },
    },
  },
  args: { target: "smtp.example.com:587" },
  render: ({
    target,
  }) => `<figure class="af-receipt" style="max-width: 760px; margin: 0" aria-label="Session receipt for ${target}">
<figcaption class="af-receipt-head"><span>Session receipt</span><span>${target}</span></figcaption>
<pre><span class="af-c">C:</span> connect 203.0.113.25:587                          <span class="af-dim">24.1ms</span>
<span class="af-s">S:</span> 220 smtp.example.com ESMTP ready                   <span class="af-dim">18.4ms</span>
<span class="af-c">C:</span> EHLO probe.example.net
<span class="af-s">S:</span> 250 smtp.example.com, 3 extensions                 <span class="af-dim">12.0ms</span>
<span class="af-c">C:</span> STARTTLS
<span class="af-s">S:</span> 220 2.0.0 Ready to start TLS                        <span class="af-dim">5.3ms</span>
   certificate <span class="af-ok">trusted</span>, expires 2026-12-28
   <span class="af-warn">extensions_changed_after_tls</span>
<span class="af-c">C:</span> QUIT
<span class="af-s">S:</span> 221 2.0.0 Bye                                       <span class="af-dim">2.0ms</span>
                                                      ------
                                                     131.4ms</pre>
</figure>`,
};

export const Receipt = {};
