import {
  Avatar,
  Button,
  type Column,
  Composer,
  DataTable,
  FileAttachment,
  Journey,
  JourneyAdd,
  JourneyBranch,
  JourneyEdge,
  JourneyExit,
  JourneyNode,
  JourneyPath,
  KeyValue,
  Message,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  Proposal,
  Readout,
  RubberStamp,
  Status,
  Tag,
  Thread,
  Timeline,
} from "@afluem/react";
import { type ReactNode, useState } from "react";
import { Console, Ico } from "./console.tsx";

const mono = (text: string) => <span className="af-mono">{text}</span>;
const draft = <Status status="unknown">Draft</Status>;
const byAgent = (
  <>
    <Avatar kind="agent" />
    Draft
  </>
);

type Signup = {
  email: string;
  name: string;
  company: string;
  plan: string;
  signedUp: string;
  country: string;
};

const SIGNUPS: Signup[] = [
  {
    email: "lena@example.org",
    name: "Lena",
    company: "Northfield",
    plan: "trial",
    signedUp: "2026-11-03",
    country: "DE",
  },
  {
    email: "rafael@example.net",
    name: "Rafael",
    company: "Casa Lume",
    plan: "trial",
    signedUp: "2026-11-04",
    country: "BR",
  },
  {
    email: "kim@example.com",
    name: "Kim",
    company: "Orbit Labs",
    plan: "trial",
    signedUp: "2026-11-04",
    country: "US",
  },
];

const SIGNUP_COLUMNS: Column<Signup>[] = [
  { id: "email", header: "email", mono: true, cell: (s) => s.email },
  { id: "first_name", header: "first_name", cell: (s) => s.name },
  { id: "company", header: "company", cell: (s) => s.company },
  { id: "plan", header: "plan", mono: true, cell: (s) => s.plan },
  {
    id: "signed_up_at",
    header: "signed_up_at",
    mono: true,
    cell: (s) => <span className="af-muted">{s.signedUp}</span>,
  },
  { id: "country", header: "country", mono: true, cell: (s) => s.country },
];

export function AgentChatScreen() {
  const [text, setText] = useState("");
  return (
    <Console view="messaging" page="journeys">
      <PageHeader
        crumbs="Journeys / Ask the agent"
        title="Welcome series for November trials"
        description="Started by Ana Souza, 29 Nov 2026, 14:02 UTC"
        actions={
          <>
            <Button>Share</Button>
            <Button variant="primary" render={<a href="#messaging/journeys/welcome-series" />}>
              Open journey
            </Button>
          </>
        }
      />
      <div className="af-split">
        <div className="af-stack af-stack--loose">
          <Thread>
            <Message from="Ana Souza" time="14:02">
              <p>
                These are the trial sign-ups from November. Draft a welcome series that gets them to
                send their first campaign in the first week.
              </p>
              <FileAttachment
                name="trial-signups-nov.csv"
                detail="1,240 rows, 6 columns, 84 KB"
                action={
                  <Button variant="ghost" size="sm">
                    Preview all
                  </Button>
                }
              >
                <DataTable
                  bare
                  layout="auto"
                  label="Preview of trial-signups-nov.csv"
                  columns={SIGNUP_COLUMNS}
                  rows={SIGNUPS}
                  rowKey={(s) => s.email}
                />
              </FileAttachment>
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
                    detail: (
                      <>
                        {mono("maria@exmaple")}, {mono("joao@")} and one empty cell. Excluded.
                      </>
                    ),
                  },
                  {
                    id: "columns",
                    tone: "ok",
                    title: "6 columns mapped",
                    detail: (
                      <>
                        {mono("first_name")} to First name, {mono("plan")} to a custom field,{" "}
                        {mono("signed_up_at")} to Signup date.
                      </>
                    ),
                    action: (
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    ),
                  },
                  {
                    id: "consent",
                    tone: "warn",
                    title: "No consent column",
                    detail:
                      "I drafted onboarding emails only. A marketing send needs a consent source first.",
                  },
                ]}
              />
              <p>Here is the plan. Nothing sends until a person approves each email.</p>
              <Proposal
                title="Welcome series"
                summary="3 emails over 7 days, 1,225 contacts"
                status={draft}
                steps={[
                  {
                    id: "1",
                    kind: "Trigger",
                    text: <>Imported from {mono("trial-signups-nov.csv")}</>,
                  },
                  { id: "2", kind: "Send", text: "Welcome to Acme, {first_name}", state: byAgent },
                  { id: "3", kind: "Wait", text: "2 days" },
                  { id: "4", kind: "Branch", text: "Sent a campaign? Yes: leave the series" },
                  {
                    id: "5",
                    kind: "Send",
                    text: "Your first campaign in five minutes",
                    state: byAgent,
                  },
                  { id: "6", kind: "Wait", text: "5 days" },
                  {
                    id: "7",
                    kind: "Send",
                    text: "What teams send in their first week",
                    state: byAgent,
                  },
                ]}
                actions={
                  <>
                    <Button
                      variant="primary"
                      size="sm"
                      render={<a href="#messaging/journeys/welcome-series" />}
                    >
                      Open the journey
                    </Button>
                    <Button size="sm" render={<a href="#messaging/review" />}>
                      Review emails
                    </Button>
                  </>
                }
                note="3 emails need approval"
              />
            </Message>
          </Thread>
          <Composer
            label="Message the agent"
            placeholder="Ask for changes, or attach another file"
            value={text}
            onValueChange={setText}
            onSend={() => setText("")}
            tools={
              <>
                <button type="button" className="af-chip">
                  <Ico name="attach" />
                  Attach CSV
                </button>
                <Tag>trial-signups-nov</Tag>
              </>
            }
          />
        </div>
        <Panel label="Made in this conversation">
          <PanelSection title="Made here">
            <PanelRow label="Contact list" note="Trial sign-ups, November">
              <span className="af-author">
                <Avatar kind="agent" />
                1,225
              </span>
            </PanelRow>
            <PanelRow label="Journey" note="Welcome series">
              {draft}
            </PanelRow>
            <PanelRow label="Templates" note="3 emails">
              {draft}
            </PanelRow>
          </PanelSection>
          <PanelSection title="Waiting on a person">
            <PanelRow label="Approve 3 emails">
              <Button size="sm" render={<a href="#messaging/review" />}>
                Review
              </Button>
            </PanelRow>
            <PanelRow label="Add a consent source" note="Needed before any marketing send">
              <Button variant="ghost" size="sm">
                Add
              </Button>
            </PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}

const approved = (version: number) => `Version ${version}, approved by Tiago Ferraz`;

function Selectable({
  id,
  selected,
  onSelect,
  children,
}: {
  id: string;
  selected: string;
  onSelect: (id: string) => void;
  children: (props: { selected: boolean; onSelect: () => void }) => ReactNode;
}) {
  return <>{children({ selected: selected === id, onSelect: () => onSelect(id) })}</>;
}

export function JourneyScreen() {
  const [selected, setSelected] = useState("welcome");
  const [question, setQuestion] = useState("");
  const pick = (id: string) => ({ selected, onSelect: setSelected, id });
  return (
    <Console view="messaging" page="journeys">
      <PageHeader
        crumbs="Journeys"
        title="Welcome series"
        description={
          <>
            Version 1, live since 29 Nov 2026, 15:10 UTC. <Status status="ok">Live</Status>
          </>
        }
        actions={
          <>
            <Button>Pause</Button>
            <Button>Edit as version 2</Button>
          </>
        }
      />
      <div className="af-split">
        <Journey label="Welcome series">
          <Selectable {...pick("trigger")}>
            {(state) => (
              <JourneyNode
                {...state}
                kind="Trigger"
                by="agent"
                title="Imported from a file"
                detail={<>{mono("trial-signups-nov.csv")}, each contact once</>}
                facts={[{ value: "1,225", label: "entered" }]}
              />
            )}
          </Selectable>
          <JourneyEdge />
          <Selectable {...pick("welcome")}>
            {(state) => (
              <JourneyNode
                {...state}
                kind="Send"
                by="agent"
                title="Welcome to Acme, {first_name}"
                detail={approved(3)}
                facts={[
                  { value: "1,225", label: "sent" },
                  { value: "97.9%", label: "delivered" },
                  { value: "41%", label: "opened" },
                ]}
              />
            )}
          </Selectable>
          <JourneyEdge />
          <Selectable {...pick("wait-1")}>
            {(state) => (
              <JourneyNode
                {...state}
                kind="Wait"
                by="Ana Souza"
                title="2 days"
                detail="Ana changed it from 3 days"
                facts={[{ value: "612", label: "here now", here: true }]}
              />
            )}
          </Selectable>
          <JourneyEdge />
          <Selectable {...pick("branch")}>
            {(state) => (
              <JourneyNode
                {...state}
                kind="Branch"
                by="agent"
                title="Sent a campaign?"
                detail={<>Event {mono("campaign.sent")} since entry</>}
                facts={[{ value: "613", label: "checked" }]}
              />
            )}
          </Selectable>
          <JourneyBranch>
            <JourneyPath label="Yes, 188">
              <JourneyExit label="Leave the series" count="188" />
            </JourneyPath>
            <JourneyPath label="No, 425">
              <Selectable {...pick("campaign")}>
                {(state) => (
                  <JourneyNode
                    {...state}
                    kind="Send"
                    by="agent"
                    title="Your first campaign in five minutes"
                    detail={approved(2)}
                    facts={[
                      { value: "425", label: "sent" },
                      { value: "98.4%", label: "delivered" },
                    ]}
                  />
                )}
              </Selectable>
              <JourneyEdge />
              <Selectable {...pick("wait-2")}>
                {(state) => (
                  <JourneyNode
                    {...state}
                    kind="Wait"
                    by="agent"
                    title="5 days"
                    facts={[{ value: "425", label: "here now", here: true }]}
                  />
                )}
              </Selectable>
              <JourneyEdge />
              <Selectable {...pick("week")}>
                {(state) => (
                  <JourneyNode
                    {...state}
                    kind="Send"
                    by="agent"
                    title="What teams send in their first week"
                    detail={approved(1)}
                    facts={[{ label: "First send 4 Dec, 15:10" }]}
                  />
                )}
              </Selectable>
              <JourneyEdge />
              <JourneyAdd />
            </JourneyPath>
          </JourneyBranch>
        </Journey>
        <Panel label="Selected step">
          <PanelSection title="Selected step">
            <div className="af-stack af-stack--tight">
              <b className="af-text-heading">Send: Welcome to Acme, {"{first_name}"}</b>
              <a className="af-link af-text-label" href="#messaging/templates/welcome">
                Open template, version 3
              </a>
            </div>
            <div className="af-row">
              <RubberStamp tone="ok" size="sm" code="v3">
                Approved
              </RubberStamp>
              <span className="af-panel-note">
                Tiago Ferraz
                <br />
                29 Nov, 14:52
              </span>
            </div>
          </PanelSection>
          <PanelSection title="Last 24 hours">
            <KeyValue
              wide
              items={[
                { label: "Sent", value: "1,225", mono: true },
                {
                  label: "Delivered",
                  value: (
                    <>
                      <span className="af-ok">1,199</span> 97.9%
                    </>
                  ),
                  mono: true,
                },
                {
                  label: "Deferred",
                  value: (
                    <>
                      <span className="af-warn">14</span> retrying
                    </>
                  ),
                  mono: true,
                },
                {
                  label: "Returned",
                  value: (
                    <>
                      <span className="af-fail">12</span> suppressed
                    </>
                  ),
                  mono: true,
                },
                { label: "Opened", value: "502 41%", mono: true },
              ]}
            />
          </PanelSection>
          <PanelSection title="Who shaped this journey">
            <Timeline
              flush
              items={[
                {
                  id: "started",
                  lead: <Avatar kind="person" name="Tiago Ferraz" />,
                  title: "Approved and started it",
                  detail: "3 emails, version 1 of the journey",
                  time: "15:10",
                },
                {
                  id: "wait",
                  lead: <Avatar kind="person" name="Ana Souza" />,
                  title: "Changed the first wait",
                  detail: "From 3 days to 2 days",
                  time: "14:40",
                },
                {
                  id: "drafted",
                  lead: <Avatar kind="agent" />,
                  title: "Drafted the journey",
                  detail: (
                    <>
                      From <a href="#messaging/agent">the chat</a>, 7 steps
                    </>
                  ),
                  time: "14:03",
                },
              ]}
            />
          </PanelSection>
          <PanelSection title="Ask the agent">
            <Composer
              compact
              label="Ask about this step"
              placeholder="Why did 12 return?"
              value={question}
              onValueChange={setQuestion}
              onSend={() => setQuestion("")}
            />
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}
