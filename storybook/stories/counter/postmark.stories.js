import { postmark, stamp } from "../lib.js";

export default {
  title: "Counter/Postmark",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A date and a result, printed in ink at 80% over a stamp or an envelope corner, rotated -9 degrees. Never alone as a badge. In day shift it multiplies onto the paper.",
      },
    },
  },
  args: { top: "EHLO GUILD", bottom: "250 OK", day: "29 NOV", year: "2026", wide: false },
  render: (args) => postmark(args),
};

export const Round = {};
export const Wide = { args: { top: "EHLO GUILD", bottom: "RELEASED", wide: true } };
export const OverAStamp = {
  render: () =>
    `<div class="eg-hero-object">${stamp({ port: "587", caption: "Submission", name: "smtpcheck", size: "lg" })}${postmark({ top: "EHLO GUILD", bottom: "RELEASED", day: "29 NOV", year: "2026", wide: true })}</div>`,
};
