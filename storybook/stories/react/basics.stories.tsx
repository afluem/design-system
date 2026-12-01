import {
  AuthorAvatar,
  Avatar,
  Button,
  InTransit,
  Kbd,
  Loader,
  PageIcon,
  pageIconNames,
  Refreshing,
  SelectionBar,
  Status,
} from "@afluem/react";
import { useState } from "react";

export default {
  title: "React/Basics",
  component: Button,
  subcomponents: {
    Status,
    Avatar,
    AuthorAvatar,
    Kbd,
    SelectionBar,
    InTransit,
    Loader,
    Refreshing,
    PageIcon,
  },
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
        <AuthorAvatar by={{ agent: "Claude Code, Ana Souza" }} />
        <AuthorAvatar by="Ana Souza" />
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

export const Loading = {
  parameters: {
    docs: {
      description: {
        story:
          "Work of unknown length: the avatar of the mark, its brush circle drawn clockwise from the landing, held, and lifted off through the gap, in a loop. The label is announced, not shown. It shows after 200ms and stands still, fully drawn, under reduced motion. `Refreshing` keeps content in place at 60% and floats the large loader over it, with no card behind it.",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: 40, alignItems: "end" }}>
      <Loader size="sm" label="Loading" />
      <Loader label="Loading" />
      <Loader size="lg" label="Loading" />
    </div>
  ),
};

export const PageIcons = {
  parameters: {
    docs: {
      description: {
        story:
          "The icon of a page: one brush stroke on the brush of the mark, which lands round and full, runs, and lifts thin, with at most one dot of ink. Each is named for what it draws; `design.md` (Iconography) says which page takes which. In a nav link or a menu item the brush draws the icon again on hover or keyboard focus, and it stands still, fully drawn, under reduced motion. The second row is the same set at 20px, the size of home pages.",
      },
    },
  },
  render: () => (
    <div className="af-stack">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, minmax(0, 1fr))", gap: 16 }}>
        {pageIconNames.map((name) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <PageIcon name={name} />
            <span className="af-mono">{name}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
        {pageIconNames.map((name) => (
          <PageIcon key={name} name={name} size={20} />
        ))}
      </div>
      <nav className="af-nav" aria-label="Sample" style={{ width: 220 }}>
        <a href="#messages" aria-current="page">
          <PageIcon name="envelope" />
          Messages
        </a>
        <a href="#domains">
          <PageIcon name="at" />
          Domains
        </a>
        <a href="#consent">
          <PageIcon name="signature" />
          Consent sources
        </a>
      </nav>
    </div>
  ),
};
