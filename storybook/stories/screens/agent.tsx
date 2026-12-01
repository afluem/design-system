import {
  Avatar,
  Button,
  Composer,
  Message,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  Proposal,
  Readout,
  Status,
  Tag,
  Thread,
} from "@afluem/react";
import { useState } from "react";
import { Console } from "./console.tsx";

const mono = (text: string) => <span className="af-mono">{text}</span>;
const draft = <Status status="unknown">Draft</Status>;
const byAgent = (
  <>
    <Avatar kind="agent" />
    Draft
  </>
);

export function AgentChatScreen() {
  const [text, setText] = useState("");
  return (
    <Console view="messaging" page="journeys">
      <PageHeader
        crumbs="Journeys / Ask the agent"
        title="Win back canceled trials"
        description="Started by Ana Souza, 30 Nov 2026, 13:50 UTC"
        actions={
          <Button variant="primary" render={<a href="#messaging/journeys/win-back" />}>
            Open the journey
          </Button>
        }
      />
      <div className="af-split">
        <div className="af-stack af-stack--loose">
          <Thread>
            <Message from="Ana Souza" time="13:50">
              <p>
                Trials that cancel hear nothing from us. Build a journey that tells them their lists
                are kept, and offers 30% off to the ones who open it.
              </p>
            </Message>
            <Message from="agent" time="13:52">
              <p>I read what the journey would start from before building it.</p>
              <Readout
                items={[
                  {
                    id: "event",
                    tone: "ok",
                    title: <>{mono("subscription.canceled")} arrives 11 times a week</>,
                    detail: "On average, over the last 4 weeks.",
                  },
                  {
                    id: "topic",
                    tone: "ok",
                    title: "Offers has 12,880 subscribers",
                    detail: "Only contacts on Offers enter; the unsubscribe link removes Offers.",
                  },
                  {
                    id: "suppressed",
                    tone: "warn",
                    title: "178 of them are suppressed",
                    detail: "They never enter.",
                  },
                  {
                    id: "no-path",
                    tone: "warn",
                    title: "No step for those who do not open",
                    detail:
                      "You did not say what happens to them. I left the No path open; checks block turning it on until it ends.",
                    action: (
                      <Button variant="ghost" size="sm">
                        Add an exit
                      </Button>
                    ),
                  },
                ]}
              />
              <p>Here is the draft. A person reviews it and turns it on.</p>
              <Proposal
                title="Win back"
                summary="2 emails over 3 days, about 11 contacts a week"
                status={draft}
                steps={[
                  {
                    id: "1",
                    kind: "Trigger",
                    text: <>Event {mono("subscription.canceled")}</>,
                  },
                  {
                    id: "2",
                    kind: "Email",
                    text: "We kept your lists, {first_name}",
                    state: byAgent,
                  },
                  { id: "3", kind: "Wait", text: "3 days" },
                  { id: "4", kind: "Condition", text: "Opened email 1? No: not set yet" },
                  {
                    id: "5",
                    kind: "Email",
                    text: "30% off for three months if you come back",
                    state: byAgent,
                  },
                  { id: "6", kind: "Exit", text: "Got the offer" },
                ]}
                actions={
                  <>
                    <Button
                      variant="primary"
                      size="sm"
                      render={<a href="#messaging/journeys/win-back" />}
                    >
                      Open the journey
                    </Button>
                    <Button size="sm" render={<a href="#messaging/journeys/win-back/checks" />}>
                      Checks
                    </Button>
                  </>
                }
                note="1 failed check, then a review"
              />
            </Message>
            <Message from="Ana Souza" time="13:57">
              <p>Make the first wait 3 days instead of 5.</p>
            </Message>
            <Message from="agent" time="13:58">
              <p>Done. The wait is 3 days in version 2. I asked nobody to review it yet.</p>
            </Message>
          </Thread>
          <Composer
            label="Message the agent"
            placeholder="Ask for changes to the journey"
            value={text}
            onValueChange={setText}
            onSend={() => setText("")}
            tools={<Tag>Win back, version 2</Tag>}
          />
        </div>
        <Panel label="Made in this conversation">
          <PanelSection title="Made here">
            <PanelRow label="Journey" note="Win back, version 2">
              {draft}
            </PanelRow>
            <PanelRow label="Emails" note="2, in the blocks of a newsletter">
              <span className="af-author">
                <Avatar kind="agent" />
                {mono("2")}
              </span>
            </PanelRow>
          </PanelSection>
          <PanelSection title="Waiting on a person">
            <PanelRow label="Ask for a review">
              <Button size="sm" render={<a href="#messaging/journeys/win-back" />}>
                Open
              </Button>
            </PanelRow>
            <PanelRow label="Turn it on" note="After the review, by a person">
              <Status status="unknown">Not yet</Status>
            </PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}
