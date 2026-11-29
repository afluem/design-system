import {
  Avatar,
  Button,
  Composer,
  FileAttachment,
  Message,
  Proposal,
  Readout,
  Status,
  Tag,
  Thread,
} from "@afluem/react";
import { useState } from "react";

export default {
  title: "React/Agent",
  component: Message,
  subcomponents: { Thread, FileAttachment, Readout, Proposal, Composer },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "A conversation with the agent. The avatar's shape says who wrote a message: a square is the agent, a circle is a person. The agent reads first, then proposes; nothing it proposes runs until a person approves.",
      },
    },
  },
};

export const Messages = {
  args: { from: "Ana Souza", time: "14:02" },
  argTypes: { from: { control: "inline-radio", options: ["agent", "Ana Souza", "Tiago Ferraz"] } },
  render: (args: Parameters<typeof Message>[0]) => (
    <div className="af-narrow">
      <Thread>
        <Message {...args}>
          <p>These are the trial sign-ups from November. Draft a welcome series for them.</p>
          <FileAttachment
            name="trial-signups-nov.csv"
            detail="1,240 rows, 6 columns, 84 KB"
            action={
              <Button variant="ghost" size="sm">
                Preview all
              </Button>
            }
          />
        </Message>
        <Message from="agent" time="14:02">
          <p>I read the file before drafting anything. This is what I found.</p>
          <Readout
            items={[
              {
                id: "ready",
                tone: "ok",
                title: "1,225 contacts ready",
                detail: "Of 1,240 rows, after removing the rows below.",
              },
              {
                id: "duplicates",
                tone: "warn",
                title: "12 duplicate addresses",
                detail: "I kept the most recent row for each address.",
                action: (
                  <Button variant="ghost" size="sm">
                    Review
                  </Button>
                ),
              },
              {
                id: "invalid",
                tone: "fail",
                title: "3 invalid addresses",
                detail: "Two malformed addresses and one empty cell. Excluded.",
              },
            ]}
          />
        </Message>
      </Thread>
    </div>
  ),
};

const draft = (
  <>
    <Avatar kind="agent" />
    Draft
  </>
);

export const Plan = {
  parameters: {
    docs: {
      description: {
        story:
          "The plan step by step, where it stands, the ways forward and what still needs a person.",
      },
    },
  },
  render: () => (
    <div className="af-narrow">
      <Proposal
        title="Welcome series"
        summary="3 emails over 7 days, 1,225 contacts"
        status={<Status status="unknown">Draft</Status>}
        steps={[
          { id: "1", kind: "Trigger", text: "Imported from a file" },
          { id: "2", kind: "Send", text: "Welcome to Acme, {first_name}", state: draft },
          { id: "3", kind: "Wait", text: "2 days" },
          { id: "4", kind: "Send", text: "Your first campaign in five minutes", state: draft },
        ]}
        actions={
          <>
            <Button variant="primary" size="sm">
              Open the journey
            </Button>
            <Button size="sm">Review emails</Button>
          </>
        }
        note="2 emails need approval"
      />
    </div>
  ),
};

function ComposerDemo() {
  const [text, setText] = useState("");
  const [question, setQuestion] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div className="af-form af-narrow">
      <Composer
        label="Message the agent"
        placeholder="Ask for changes, or attach another file"
        value={text}
        onValueChange={setText}
        onSend={(message) => {
          setSent([...sent, message]);
          setText("");
        }}
        tools={<Tag>trial-signups-nov</Tag>}
      />
      <Composer
        compact
        label="Ask about this step"
        placeholder="Why did 12 return?"
        value={question}
        onValueChange={setQuestion}
        onSend={(message) => {
          setSent([...sent, message]);
          setQuestion("");
        }}
      />
      <p className="af-muted af-text-caption">
        {sent.length === 0 ? "Nothing sent yet." : `Sent: ${sent.join(" | ")}`}
      </p>
    </div>
  );
}

export const Composers = {
  parameters: {
    docs: {
      description: {
        story:
          "Enter sends the trimmed text, Shift+Enter is a new line, and nothing sends while the field is empty. `compact` is one line for a side panel.",
      },
    },
  },
  render: () => <ComposerDemo />,
};
