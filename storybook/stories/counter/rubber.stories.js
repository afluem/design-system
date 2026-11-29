import { STATUS } from "../lib.js";

export default {
  title: "Counter/Rubber stamp",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The verdict of one session, check or delivery: the fixed word and the reply code, double ruled, rotated -4 degrees. One per result.",
      },
    },
  },
  argTypes: { status: { control: "inline-radio", options: ["ok", "warn", "fail", "unknown"] } },
  args: { status: "ok", code: "250" },
  render: ({ status, code }) =>
    `<span class="af-rubber af-rubber--${status}">${STATUS[status].word}${code ? ` <code>${code}</code>` : ""}</span>`,
};

export const Delivered = {};
export const AllVerdicts = {
  render: () =>
    `<div style="display: flex; flex-wrap: wrap; gap: 32px; padding: 8px">${[
      "ok",
      "warn",
      "fail",
      "unknown",
    ]
      .map(
        (s) =>
          `<span class="af-rubber af-rubber--${s}">${STATUS[s].word}${STATUS[s].reply ? ` <code>${STATUS[s].reply}</code>` : ""}</span>`,
      )
      .join("")}</div>`,
};
