import { Avatar, Button, InTransit, Kbd, SelectionBar, Status } from "@afluem/react";
import { useState } from "react";

export default {
  title: "React/Basics",
  component: Button,
  subcomponents: { Status, Avatar, Kbd, SelectionBar, InTransit },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "The React components render the af-* classes of @afluem/ui. Buttons are the counter buttons at the console scale: a 2px ink edge and a 3px hard shadow in day shift, 32px, and `sm` at 28px with the same edge and shadow for rows and toolbars. Props pick classes; `render` swaps the element; `className` accepts a string or a function of state.",
      },
    },
  },
};

export const Buttons = {
  args: { variant: "primary", size: "md", loading: false, children: "Approve version 3" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "ghost", "danger"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
  render: (args: Parameters<typeof Button>[0]) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button {...args} />
      <Button variant="ghost" render={<a href="#top" />}>
        A link, through render
      </Button>
    </div>
  ),
};

export const StatusAndAvatars = {
  render: () => (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <Status status="ok">Delivered</Status>
        <Status status="warn">Deferred</Status>
        <Status status="fail">Returned</Status>
        <Status status="info">In review</Status>
        <Status status="unknown">Draft</Status>
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Avatar kind="agent" />
        <Avatar kind="agent" size="lg" />
        <Avatar kind="person" name="Ana Souza" />
        <Avatar kind="person" name="Tiago Ferraz" size="lg" />
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <Kbd keys={["G", "H"]} />
        <Kbd keys="Cmd K" />
        <Kbd keys="?" />
      </div>
    </div>
  ),
};

function SelectionDemo() {
  const [selected, setSelected] = useState(2);
  return (
    <div style={{ maxWidth: 760 }}>
      <SelectionBar count={selected} fact={selected > 0 ? "No failed checks" : undefined}>
        <Button size="sm" onClick={() => setSelected(0)}>
          Clear
        </Button>
        <Button size="sm" variant="primary" disabled={selected === 0}>
          Approve {selected}
        </Button>
      </SelectionBar>
    </div>
  );
}

export const Selection = { render: () => <SelectionDemo /> };

export const Sending = {
  parameters: {
    docs: {
      description: {
        story:
          "Something on its way: the airmail band moves, the sentence is announced once, and the stage it has reached changes under it without being announced. It stands still under reduced motion.",
      },
    },
  },
  render: () => (
    <div style={{ maxWidth: 480 }}>
      <InTransit
        label="Sending to ops@example.org"
        stage={
          <>
            <span className="af-c">C:</span> EHLO mail.example.com
          </>
        }
      />
    </div>
  ),
};
