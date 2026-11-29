---

title: "Layout"
weight: 6
description: "Spacing, the home page, docs page and console structure, radii, elevation and rules."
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
- **Console:** a 232px sidebar and the content panel on the `surface-sunken`
  window, inset 8px. The page header opens the panel; 20px between blocks;
  40px table rows. Under 1000px the sidebar hides and the panel runs full
  width.
- **Radii:** paper-small. 2px for stamp faces and chips, 4px for badges,
  keycaps and counter buttons, 6px for console controls and code, 8px for
  cards and panels, 12px for dialogs and the command menu.
- **Elevation:** a hairline first. `shadow-xs` on raised controls in light,
  `shadow-sm` for cards at rest, `shadow-lg` for floating layers, the only
  blurred shadow. `shadow-stamp`, a hard 3px offset, belongs to counter
  buttons, stamps and envelopes in day shift. In dark, height is lightness.
- **Rules:** solid hairlines between rows; dashed `line-strong` for tear lines,
  receipt headers, docs h2 and notes. Never a dashed border on a control.
