export default {
  title: "Counter/Button",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          'One class for both layers. On the counter in day shift: a 2px ink edge, a 3px hard shadow, and the button presses down by `offset-press`. At night the edge is a hairline and nothing moves. Under `data-layer="console"` it is 32px, radius 6, weight 500.',
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: ["secondary", "primary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
    state: {
      control: "inline-radio",
      options: ["rest", "hover", "active", "focus", "disabled", "loading"],
    },
  },
  args: { label: "Run a probe", variant: "primary", size: "md", state: "rest" },
  render: ({ label, variant, size, state }) => {
    const cls = [
      "eg-button",
      variant === "secondary" ? "" : `eg-button--${variant}`,
      size === "md" ? "" : `eg-button--${size}`,
    ]
      .filter(Boolean)
      .join(" ");
    const attrs =
      state === "disabled"
        ? " disabled"
        : state === "loading"
          ? ' aria-busy="true"'
          : state === "rest"
            ? ""
            : ` data-state="${state}"`;
    const spin = state === "loading" ? '<span class="eg-spinner"></span>' : "";
    return `<button type="button" class="${cls}"${attrs}>${spin}${label}</button>`;
  },
};

export const Primary = {};
export const Secondary = { args: { variant: "secondary", label: "Read the docs" } };
export const Link = {
  render: () => '<a class="eg-link" href="#top">Read the quickstart</a>',
};
