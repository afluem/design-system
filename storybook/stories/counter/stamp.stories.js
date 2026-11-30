import { stamp } from "../lib.js";

export default {
  title: "Counter/Stamp",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A stamp lists one tool, in the manner of 1950s and 60s modernist issues: AFLUEM as the issuer, the port it speaks to as the value, the caption for what that port is for, and the mark's brush circle cut large, printed over a second impression in the reply ink. Printed ink: the same in both themes. Home pages, share images and project lists only.",
      },
    },
  },
  argTypes: {
    face: { control: "inline-radio", options: ["airmail", "vermilion", "kraft", "ink"] },
    size: { control: "inline-radio", options: ["md", "lg"] },
  },
  args: { port: "587", caption: "Submission", name: "smtpcheck", face: "airmail", size: "md" },
  render: (args) => stamp(args),
};

export const Airmail = {};
export const Large = { args: { size: "lg" } };
export const Faces = {
  render: () =>
    `<div style="display: flex; flex-wrap: wrap; gap: 24px">${[
      stamp({ port: "587", caption: "Submission", name: "smtpcheck" }),
      stamp({ port: "25", caption: "Relay", name: "Specimen", face: "vermilion" }),
      stamp({ port: "465", caption: "Implicit TLS", name: "Specimen", face: "kraft" }),
      stamp({ port: "53", caption: "DNS", name: "Specimen", face: "ink" }),
    ].join("")}</div>`,
};
