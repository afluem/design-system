export default {
  title: "Counter/Small parts",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The airmail band (one per page, at the very top), the eyebrow above a section title, the install line for the one command a page asks the reader to run, the note for a fact that prevents a wrong conclusion, and keycaps.",
      },
    },
  },
};

export const AirmailBand = { render: () => '<div class="af-airmail"></div>' };

export const Eyebrow = {
  render: () =>
    '<span class="af-eyebrow">Guides</span><h2 class="af-title">Return to sender, with the reason.</h2>',
};

export const InstallLine = {
  render: () =>
    '<div class="af-install"><span class="af-prompt" aria-hidden="true">$</span><code>brew install ehloguild/tap/smtpcheck</code><button type="button" class="af-copy" aria-label="Copy the command brew install ehloguild/tap/smtpcheck">Copy</button></div>',
};

export const Note = {
  render: () =>
    '<div class="af-note" style="max-width: 676px"><span class="af-eyebrow">Note</span><div>A connect timeout on port 25 from a laptop, CI runner or cloud VM usually means outbound port 25 is blocked on that network, not that the server is down.</div></div>',
};

export const Keys = {
  render: () =>
    '<p>Open the command menu with <kbd class="af-kbd">Cmd K</kbd>, or press <kbd class="af-kbd">G</kbd> then <kbd class="af-kbd">D</kbd> for Domains.</p>',
};
