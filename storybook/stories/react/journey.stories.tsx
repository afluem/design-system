import {
  Journey,
  JourneyAdd,
  JourneyBranch,
  JourneyEdge,
  JourneyExit,
  JourneyNode,
  JourneyPath,
  RubberStamp,
  Status,
  Tag,
} from "@afluem/react";
import { useState } from "react";

export default {
  title: "React/Journey",
  component: JourneyNode,
  subcomponents: {
    Journey,
    JourneyEdge,
    JourneyBranch,
    JourneyPath,
    JourneyExit,
    JourneyAdd,
    RubberStamp,
    Tag,
  },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "A journey from the trigger down. Each node says what kind of step it is, who last shaped it and how many contacts passed or wait. With `onSelect` the whole node is one button.",
      },
    },
  },
};

function Canvas() {
  const [selected, setSelected] = useState("send");
  const pick = (id: string) => ({ selected: selected === id, onSelect: () => setSelected(id) });
  return (
    <Journey label="Welcome series">
      <JourneyNode
        {...pick("trigger")}
        kind="Trigger"
        by="agent"
        title="Imported from a file"
        detail="Each contact once"
        facts={[{ value: "1,225", label: "entered" }]}
      />
      <JourneyEdge />
      <JourneyNode
        {...pick("send")}
        kind="Send"
        by="Ana Souza"
        title="Welcome to Acme, {first_name}"
        detail="Version 3, approved by Tiago Ferraz"
        facts={[
          { value: "1,225", label: "sent" },
          { value: "612", label: "here now", here: true },
        ]}
      />
      <JourneyEdge />
      <JourneyNode
        {...pick("branch")}
        kind="Branch"
        by="agent"
        title="Sent a campaign?"
        facts={[{ value: "613", label: "checked" }]}
      />
      <JourneyBranch>
        <JourneyPath label="Yes, 188">
          <JourneyExit label="Leave the series" count="188" />
        </JourneyPath>
        <JourneyPath label="No, 425">
          <JourneyNode
            {...pick("wait")}
            kind="Wait"
            by="agent"
            title="5 days"
            facts={[{ value: "425", label: "here now", here: true }]}
          />
          <JourneyEdge />
          <JourneyAdd />
        </JourneyPath>
      </JourneyBranch>
    </Journey>
  );
}

export const Flow = {
  parameters: {
    docs: {
      description: { story: "Click a node, or Tab to it and press Enter, to select it." },
    },
  },
  render: () => <Canvas />,
};

export const Node = {
  args: {
    kind: "Send",
    by: "agent",
    title: "Welcome to Acme, {first_name}",
    detail: "Version 3, approved by Tiago Ferraz",
    selected: true,
    facts: [
      { value: "1,225", label: "sent" },
      { value: "97.9%", label: "delivered" },
    ],
  },
  argTypes: { by: { control: "inline-radio", options: ["agent", "Ana Souza", "Tiago Ferraz"] } },
  render: (args: Parameters<typeof JourneyNode>[0]) => <JourneyNode {...args} />,
};

export const Verdicts = {
  parameters: {
    docs: {
      description: {
        story:
          "A rubber stamp is the verdict on one thing, said once: Delivered (2xx), Deferred (4xx), Returned (5xx), Unsorted (no result). A version moves Draft, In review, Approved, or back with Changes requested. Lists use `Status`.",
      },
    },
  },
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      <div className="af-row" style={{ gap: 32 }}>
        <RubberStamp tone="ok" code="250">
          Delivered
        </RubberStamp>
        <RubberStamp tone="warn" code="451">
          Deferred
        </RubberStamp>
        <RubberStamp tone="fail" code="550">
          Returned
        </RubberStamp>
        <RubberStamp>Unsorted</RubberStamp>
      </div>
      <div className="af-states">
        <Status status="unknown">Draft</Status>
        <Status status="info">In review</Status>
        <Status status="warn">Changes requested</Status>
        <Status status="ok">Approved</Status>
        <RubberStamp tone="ok" size="sm" code="v3">
          Approved
        </RubberStamp>
        <Tag>trial-signups-nov</Tag>
      </div>
    </div>
  ),
};
