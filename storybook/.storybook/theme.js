import { tokens } from "@ehloguild/tokens";
import { create } from "storybook/theming";

const c = tokens.light.color;
const f = tokens.base.font.family;

export default create({
  base: "light",
  brandTitle: `<span style="display: inline-flex; align-items: center; gap: 10px"><img src="mark.svg" width="26" height="26" alt=""><span style="display: grid; gap: 3px"><span style="font: 700 15px/1 ${f.display}; letter-spacing: -0.01em">EHLO Guild</span><span style="font: 500 11px/1 ${f.mono}; letter-spacing: 0.08em; text-transform: uppercase; color: ${c["ink-muted"]}">Design system</span></span></span>`,
  brandUrl: "https://github.com/ehloguild/design-system",
  brandTarget: "_blank",
  colorPrimary: c.airmail,
  colorSecondary: c.airmail,
  appBg: c["surface-sunken"],
  appContentBg: c.surface,
  appPreviewBg: c.surface,
  appBorderColor: c.line,
  appBorderRadius: 6,
  textColor: c.ink,
  textMutedColor: c["ink-muted"],
  textInverseColor: c["on-airmail"],
  barBg: c.surface,
  barTextColor: c["ink-muted"],
  barSelectedColor: c["airmail-text"],
  barHoverColor: c["airmail-text"],
  inputBg: c["surface-raised"],
  inputBorder: c["control-border"],
  inputTextColor: c.ink,
  inputBorderRadius: 6,
  fontBase: f.sans,
  fontCode: f.mono,
});
