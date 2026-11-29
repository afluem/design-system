---

title: "Console overview"
weight: 1
width: full
toc: false
description: "The overview page of the self-hosted console, built only from the console kit."
---

The sidebar names the instance, not a tenant: operators run their own.
Instance health, listener ports and the version sit where an operator looks
first when mail stops. Every element is a class from the
[console kit](../../components/console/).

{{< example source="false" label="Console overview" >}}
<div class="eg-demo eg-demo--flush" data-layer="console">
<div class="eg-shell">
<aside class="eg-sidebar">
<div class="eg-instance"><img src="../../../images/logo.svg" alt=""><span><b>mail.example.com</b><small>self-hosted / prod</small></span>{{< lucide "updown" >}}</div>
<button type="button" class="eg-search-trigger">{{< lucide "search" >}}Search<span class="eg-kbd">Cmd K</span></button>
<nav class="eg-nav" aria-label="Console">
<a href="#" aria-current="page">{{< lucide "activity" >}}Overview</a>
<a href="#">{{< lucide "inbox" >}}Messages</a>
<a href="#">{{< lucide "layers" >}}Queues<span class="eg-count">214</span></a>
<small>Configure</small>
<a href="#">{{< lucide "globe" >}}Domains<span class="eg-count">1</span></a>
<a href="#">{{< lucide "server" >}}IPs and pools</a>
<a href="#">{{< lucide "zap" >}}Webhooks</a>
<a href="#">{{< lucide "key" >}}API keys</a>
<small>Deliverability</small>
<a href="#">{{< lucide "ban" >}}Suppressions</a>
<a href="#">{{< lucide "sliders" >}}Settings</a>
</nav>
<div class="eg-health">
<header>Instance<span>v0.4.0</span></header>
<ul>
<li><span class="eg-dot eg-dot--ok">SMTP :25</span><span>listening</span></li>
<li><span class="eg-dot eg-dot--ok">Submission :587</span><span>listening</span></li>
<li><span class="eg-dot eg-dot--warn">Queue</span><span>214 / 3m</span></li>
<li><span class="eg-dot eg-dot--ok">Disk</span><span>38% used</span></li>
</ul>
<span class="eg-health-update">{{< lucide "up" >}}v0.5.0 available</span>
</div>
</aside>
<div class="eg-content">
<div class="eg-page-header">
<div><div class="eg-crumbs">mail.example.com</div><h2>Overview</h2><p>Last 24 hours, all domains, times in UTC.</p></div>
<div class="eg-page-header-actions"><fieldset class="eg-segmented"><legend class="eg-sr">Range</legend><button type="button">1h</button><button type="button" aria-pressed="true">24h</button><button type="button">7d</button></fieldset><button type="button" class="eg-button">{{< lucide "refresh" >}}Refresh</button><button type="button" class="eg-button eg-button--primary">{{< lucide "send" >}}Send test</button></div>
</div>
<div class="eg-metrics">
<div class="eg-metric"><span class="eg-metric-label">{{< lucide "send" >}}Sent</span><span class="eg-metric-value">18,402</span><span class="eg-metric-delta"><span class="eg-ok">+6.2%</span><svg viewBox="0 0 84 24" aria-hidden="true"><path d="M0.0 16.3 L5.6 8.5 L11.2 6.0 L16.8 9.0 L22.4 2.0 L28.0 3.9 L33.6 9.6 L39.2 10.0 L44.8 17.7 L50.4 16.6 L56.0 17.0 L61.6 22.0 L67.2 19.1 L72.8 13.6 L78.4 13.4 L84.0 7.6 L 84 24 L 0 24 Z" fill="var(--eg-color-airmail-text)" opacity="0.12"/><path d="M0.0 16.3 L5.6 8.5 L11.2 6.0 L16.8 9.0 L22.4 2.0 L28.0 3.9 L33.6 9.6 L39.2 10.0 L44.8 17.7 L50.4 16.6 L56.0 17.0 L61.6 22.0 L67.2 19.1 L72.8 13.6 L78.4 13.4 L84.0 7.6" fill="none" stroke="var(--eg-color-airmail-text)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="84.0" cy="7.6" r="2.2" fill="var(--eg-color-airmail-text)"/></svg></span></div>
<div class="eg-metric"><span class="eg-metric-label">{{< lucide "ok" >}}Delivered</span><span class="eg-metric-value">97.8<small>%</small></span><span class="eg-metric-delta"><span class="eg-ok">+0.4 pt</span><svg viewBox="0 0 84 24" aria-hidden="true"><path d="M0.0 17.2 L5.6 12.1 L11.2 9.3 L16.8 9.2 L22.4 2.0 L28.0 4.5 L33.6 14.1 L39.2 11.4 L44.8 16.4 L50.4 19.5 L56.0 19.0 L61.6 22.0 L67.2 17.5 L72.8 16.7 L78.4 11.5 L84.0 10.7 L 84 24 L 0 24 Z" fill="var(--eg-color-ok-solid)" opacity="0.12"/><path d="M0.0 17.2 L5.6 12.1 L11.2 9.3 L16.8 9.2 L22.4 2.0 L28.0 4.5 L33.6 14.1 L39.2 11.4 L44.8 16.4 L50.4 19.5 L56.0 19.0 L61.6 22.0 L67.2 17.5 L72.8 16.7 L78.4 11.5 L84.0 10.7" fill="none" stroke="var(--eg-color-ok-solid)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="84.0" cy="10.7" r="2.2" fill="var(--eg-color-ok-solid)"/></svg></span></div>
<div class="eg-metric"><span class="eg-metric-label">{{< lucide "warn" >}}Deferred</span><span class="eg-metric-value">1.6<small>%</small></span><span class="eg-metric-delta"><span>212 greylisted</span><svg viewBox="0 0 84 24" aria-hidden="true"><path d="M0.0 16.4 L5.6 6.5 L11.2 3.8 L16.8 8.6 L22.4 2.0 L28.0 4.8 L33.6 9.3 L39.2 11.7 L44.8 21.5 L50.4 20.5 L56.0 19.0 L61.6 19.4 L67.2 22.0 L72.8 18.2 L78.4 16.5 L84.0 13.0 L 84 24 L 0 24 Z" fill="var(--eg-color-warn-solid)" opacity="0.12"/><path d="M0.0 16.4 L5.6 6.5 L11.2 3.8 L16.8 8.6 L22.4 2.0 L28.0 4.8 L33.6 9.3 L39.2 11.7 L44.8 21.5 L50.4 20.5 L56.0 19.0 L61.6 19.4 L67.2 22.0 L72.8 18.2 L78.4 16.5 L84.0 13.0" fill="none" stroke="var(--eg-color-warn-solid)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="84.0" cy="13.0" r="2.2" fill="var(--eg-color-warn-solid)"/></svg></span></div>
<div class="eg-metric"><span class="eg-metric-label">{{< lucide "fail" >}}Returned</span><span class="eg-metric-value">0.6<small>%</small></span><span class="eg-metric-delta"><span class="eg-fail">+0.2 pt</span><svg viewBox="0 0 84 24" aria-hidden="true"><path d="M0.0 13.7 L5.6 8.2 L11.2 6.0 L16.8 7.1 L22.4 2.0 L28.0 4.8 L33.6 11.3 L39.2 10.7 L44.8 16.0 L50.4 18.9 L56.0 16.7 L61.6 22.0 L67.2 16.0 L72.8 17.3 L78.4 11.7 L84.0 6.3 L 84 24 L 0 24 Z" fill="var(--eg-color-fail-solid)" opacity="0.12"/><path d="M0.0 13.7 L5.6 8.2 L11.2 6.0 L16.8 7.1 L22.4 2.0 L28.0 4.8 L33.6 11.3 L39.2 10.7 L44.8 16.0 L50.4 18.9 L56.0 16.7 L61.6 22.0 L67.2 16.0 L72.8 17.3 L78.4 11.7 L84.0 6.3" fill="none" stroke="var(--eg-color-fail-solid)" stroke-width="1.5" stroke-linejoin="round"/><circle cx="84.0" cy="6.3" r="2.2" fill="var(--eg-color-fail-solid)"/></svg></span></div>
</div>
<div class="eg-card">
<div class="eg-card-head"><h3>Volume by hour</h3><div class="eg-legend"><span><i style="background: var(--eg-color-ok-solid)"></i>Delivered</span><span><i style="background: var(--eg-color-warn-solid)"></i>Deferred</span><span><i style="background: var(--eg-color-fail-solid)"></i>Returned</span></div></div>
<div class="eg-chart"><svg viewBox="0 0 720 180" role="img" aria-label="Messages per hour over 24 hours, stacked by status" style="display:block;width:100%;height:auto"><line x1="34" x2="720" y1="160" y2="160" stroke="var(--eg-color-line)"/><text x="26" y="164" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">0</text><line x1="34" x2="720" y1="108.66666666666667" y2="108.66666666666667" stroke="var(--eg-color-line)" stroke-dasharray="2 4"/><text x="26" y="112.66666666666667" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">400</text><line x1="34" x2="720" y1="57.33333333333334" y2="57.33333333333334" stroke="var(--eg-color-line)" stroke-dasharray="2 4"/><text x="26" y="61.33333333333334" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">800</text><line x1="34" x2="720" y1="6" y2="6" stroke="var(--eg-color-line)" stroke-dasharray="2 4"/><text x="26" y="10" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">1200</text><rect x="39.1" y="138.8" width="18.3" height="21.2" fill="var(--eg-color-ok-solid)"/><rect x="39.1" y="138.4" width="18.3" height="0.5" fill="var(--eg-color-warn-solid)"/><rect x="39.1" y="138.2" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><text x="48.3" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">00:00</text><rect x="67.7" y="137.4" width="18.3" height="22.6" fill="var(--eg-color-ok-solid)"/><rect x="67.7" y="137.0" width="18.3" height="0.5" fill="var(--eg-color-warn-solid)"/><rect x="67.7" y="136.9" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="96.3" y="125.0" width="18.3" height="35.0" fill="var(--eg-color-ok-solid)"/><rect x="96.3" y="124.3" width="18.3" height="0.6" fill="var(--eg-color-warn-solid)"/><rect x="96.3" y="124.1" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="124.9" y="134.3" width="18.3" height="25.7" fill="var(--eg-color-ok-solid)"/><rect x="124.9" y="134.1" width="18.3" height="0.5" fill="var(--eg-color-warn-solid)"/><rect x="124.9" y="133.8" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="153.5" y="117.0" width="18.3" height="43.0" fill="var(--eg-color-ok-solid)"/><rect x="153.5" y="116.2" width="18.3" height="0.8" fill="var(--eg-color-warn-solid)"/><rect x="153.5" y="116.0" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><text x="162.6" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">04:00</text><rect x="182.1" y="119.6" width="18.3" height="40.4" fill="var(--eg-color-ok-solid)"/><rect x="182.1" y="119.1" width="18.3" height="0.5" fill="var(--eg-color-warn-solid)"/><rect x="182.1" y="118.8" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="210.6" y="111.9" width="18.3" height="48.1" fill="var(--eg-color-ok-solid)"/><rect x="210.6" y="110.7" width="18.3" height="1.2" fill="var(--eg-color-warn-solid)"/><rect x="210.6" y="110.3" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="239.2" y="86.7" width="18.3" height="73.3" fill="var(--eg-color-ok-solid)"/><rect x="239.2" y="85.1" width="18.3" height="1.7" fill="var(--eg-color-warn-solid)"/><rect x="239.2" y="84.8" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="267.8" y="79.3" width="18.3" height="80.7" fill="var(--eg-color-ok-solid)"/><rect x="267.8" y="78.4" width="18.3" height="0.9" fill="var(--eg-color-warn-solid)"/><rect x="267.8" y="77.6" width="18.3" height="0.8" fill="var(--eg-color-fail-solid)"/><text x="277.0" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">08:00</text><rect x="296.4" y="68.9" width="18.3" height="91.1" fill="var(--eg-color-ok-solid)"/><rect x="296.4" y="67.2" width="18.3" height="1.7" fill="var(--eg-color-warn-solid)"/><rect x="296.4" y="66.6" width="18.3" height="0.6" fill="var(--eg-color-fail-solid)"/><rect x="325.0" y="60.7" width="18.3" height="99.3" fill="var(--eg-color-ok-solid)"/><rect x="325.0" y="59.9" width="18.3" height="0.8" fill="var(--eg-color-warn-solid)"/><rect x="325.0" y="59.6" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="353.6" y="41.3" width="18.3" height="118.7" fill="var(--eg-color-ok-solid)"/><rect x="353.6" y="38.1" width="18.3" height="3.2" fill="var(--eg-color-warn-solid)"/><rect x="353.6" y="36.9" width="18.3" height="1.2" fill="var(--eg-color-fail-solid)"/><rect x="382.1" y="41.9" width="18.3" height="118.1" fill="var(--eg-color-ok-solid)"/><rect x="382.1" y="39.1" width="18.3" height="2.8" fill="var(--eg-color-warn-solid)"/><rect x="382.1" y="38.1" width="18.3" height="1.0" fill="var(--eg-color-fail-solid)"/><text x="391.3" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">12:00</text><rect x="410.7" y="41.3" width="18.3" height="118.7" fill="var(--eg-color-ok-solid)"/><rect x="410.7" y="39.4" width="18.3" height="1.9" fill="var(--eg-color-warn-solid)"/><rect x="410.7" y="38.7" width="18.3" height="0.6" fill="var(--eg-color-fail-solid)"/><rect x="439.3" y="41.9" width="18.3" height="118.1" fill="var(--eg-color-ok-solid)"/><rect x="439.3" y="39.4" width="18.3" height="2.6" fill="var(--eg-color-warn-solid)"/><rect x="439.3" y="38.6" width="18.3" height="0.8" fill="var(--eg-color-fail-solid)"/><rect x="467.9" y="49.6" width="18.3" height="110.4" fill="var(--eg-color-ok-solid)"/><rect x="467.9" y="47.6" width="18.3" height="2.1" fill="var(--eg-color-warn-solid)"/><rect x="467.9" y="47.1" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="496.5" y="48.4" width="18.3" height="111.6" fill="var(--eg-color-ok-solid)"/><rect x="496.5" y="46.7" width="18.3" height="1.7" fill="var(--eg-color-warn-solid)"/><rect x="496.5" y="46.2" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><text x="505.6" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">16:00</text><rect x="525.1" y="65.5" width="18.3" height="94.5" fill="var(--eg-color-ok-solid)"/><rect x="525.1" y="62.9" width="18.3" height="2.7" fill="var(--eg-color-warn-solid)"/><rect x="525.1" y="62.1" width="18.3" height="0.8" fill="var(--eg-color-fail-solid)"/><rect x="553.6" y="75.7" width="18.3" height="84.3" fill="var(--eg-color-ok-solid)"/><rect x="553.6" y="73.2" width="18.3" height="2.4" fill="var(--eg-color-warn-solid)"/><rect x="553.6" y="72.7" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="582.2" y="75.6" width="18.3" height="84.4" fill="var(--eg-color-ok-solid)"/><rect x="582.2" y="74.5" width="18.3" height="1.0" fill="var(--eg-color-warn-solid)"/><rect x="582.2" y="73.9" width="18.3" height="0.6" fill="var(--eg-color-fail-solid)"/><rect x="610.8" y="82.9" width="18.3" height="77.1" fill="var(--eg-color-ok-solid)"/><rect x="610.8" y="82.0" width="18.3" height="0.9" fill="var(--eg-color-warn-solid)"/><rect x="610.8" y="81.3" width="18.3" height="0.6" fill="var(--eg-color-fail-solid)"/><text x="620.0" y="176" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="var(--eg-color-ink-muted)">20:00</text><rect x="639.4" y="105.8" width="18.3" height="54.2" fill="var(--eg-color-ok-solid)"/><rect x="639.4" y="104.9" width="18.3" height="0.9" fill="var(--eg-color-warn-solid)"/><rect x="639.4" y="104.4" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="668.0" y="120.9" width="18.3" height="39.1" fill="var(--eg-color-ok-solid)"/><rect x="668.0" y="119.8" width="18.3" height="1.0" fill="var(--eg-color-warn-solid)"/><rect x="668.0" y="119.4" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/><rect x="696.6" y="130.4" width="18.3" height="29.6" fill="var(--eg-color-ok-solid)"/><rect x="696.6" y="130.1" width="18.3" height="0.5" fill="var(--eg-color-warn-solid)"/><rect x="696.6" y="130.0" width="18.3" height="0.5" fill="var(--eg-color-fail-solid)"/></svg></div>
</div>
<div class="eg-demo-grid">
<div class="eg-card">
<div class="eg-card-head"><h3>Needs attention</h3><span class="eg-count">3</span></div>
<ul class="eg-attention">
<li><span class="eg-fail">{{< lucide "fail" >}}</span><div>Return-Path CNAME does not match<p>bounce.example.com points to bounce.example.net. Bounces will not reach this instance.</p></div><button type="button" class="eg-button eg-button--sm">Fix</button></li>
<li><span class="eg-warn">{{< lucide "warn" >}}</span><div>203.0.113.25 has no matching PTR<p>The HELO name is mail.example.com; reverse DNS returns nothing. Some receivers defer on this.</p></div><button type="button" class="eg-button eg-button--sm">Details</button></li>
<li><span class="eg-warn">{{< lucide "clock" >}}</span><div>DMARC record pending for 2 days<p>Without DMARC, large receivers apply their own policy.</p></div><button type="button" class="eg-button eg-button--ghost eg-button--sm">Copy record</button></li>
</ul>
</div>
<div class="eg-card">
<div class="eg-card-head"><h3>Top reply codes</h3><p>24h</p></div>
<div class="eg-table-scroll"><table class="eg-table">
<thead><tr><th>Reply</th><th>Meaning</th><th class="eg-num">Count</th></tr></thead>
<tbody>
<tr><td class="eg-mono eg-ok">250 2.0.0</td><td>Accepted</td><td class="eg-muted eg-num">17,996</td></tr>
<tr><td class="eg-mono eg-warn">451 4.7.1</td><td>Greylisted</td><td class="eg-muted eg-num">212</td></tr>
<tr><td class="eg-mono eg-warn">421 4.7.0</td><td>Rate limited by receiver</td><td class="eg-muted eg-num">83</td></tr>
<tr><td class="eg-mono eg-fail">550 5.1.1</td><td>Mailbox does not exist</td><td class="eg-muted eg-num">96</td></tr>
<tr><td class="eg-mono eg-fail">554 5.7.1</td><td>Rejected by policy</td><td class="eg-muted eg-num">15</td></tr>
</tbody>
</table></div>
</div>
</div>
</div>
</div>
</div>
{{< /example >}}
