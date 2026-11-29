import { stamp } from "../lib.js";

export default {
  title: "Counter/Stamp",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A stamp lists one tool. The face value is the port it speaks to; the caption says what that port is for. Printed ink: the same in both themes. Home pages, share images and project lists only.",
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
