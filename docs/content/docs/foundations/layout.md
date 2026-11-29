---

title: "Layout"
weight: 6
description: "Spacing, the home page and docs page structure, radii, shadows and rules."
---

- **Spacing:** a 4px base, `space-1` (4px) to `space-24` (96px). Docs use up
  to `space-12`; home pages add `space-16` and `space-24`.
- **Home page:** the hero (`eg-hero`): eyebrow, headline (`eg-display`), lead
  (`eg-lead`), two buttons (`eg-actions`), the install line, and the hero
  object (`eg-hero-object`): the project's large stamp with a wide postmark
  across its lower edge. Then sections (`eg-section`) opened by an eyebrow and
  a title (`eg-title`). The smtpcheck home page and this site's home page use
  this layout.
- **Docs page:** a 256px sidebar, a reading column of at most 720px and an
  on-this-page list. The h1 is display 700; each h2 has a dashed rule under it.
  Docs use receipts, rubber stamps, notes and the install line; stamps,
  postmarks and envelopes stay on home pages.
- **Radii:** paper-small. 1px for stamp faces, 3px for badges, 4px for buttons
  and code, 6px for cards and envelopes.
- **Shadows:** `shadow-stamp`, a hard 3px offset, for stamps, envelopes and
  buttons; `shadow-sm` for cards at rest; `shadow-lg` for floating layers.
- **Rules:** solid hairlines between rows; dashed `line-strong` for tear lines,
  receipt headers, docs h2 and notes. Never a dashed border on a control.
