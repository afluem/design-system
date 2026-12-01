import {
  Alert,
  AlertMark,
  AuthorAvatar,
  Button,
  Card,
  type Column,
  DataTable,
  ItemList,
  Metric,
  Metrics,
  PageHeader,
  Status,
  Toolbar,
} from "@afluem/react";
import { CLAUDE, CURSOR } from "./agents.tsx";
import { Console, Ico } from "./console.tsx";
import { Author, JOURNEYS, type Journey } from "./lists.tsx";

const dash = <span className="af-muted">-</span>;

const HOME_COLUMNS: Column<Journey>[] = [
  { id: "name", header: "Journey", cell: (j) => j.name },
  {
    id: "status",
    header: "Status",
    width: 120,
    cell: (j) => (
      <Status status={j.status} icon={j.icon ? <Ico name={j.icon} size={14} /> : undefined}>
        {j.word}
      </Status>
    ),
  },
  {
    id: "inside",
    header: "In it now",
    width: 140,
    align: "end",
    mono: true,
    cell: (j) => j.inside ?? dash,
  },
  {
    id: "sent",
    header: "Sent, 7 days",
    width: 120,
    align: "end",
    mono: true,
    cell: (j) => j.sent ?? dash,
  },
  {
    id: "delivered",
    header: "Delivered",
    width: 110,
    align: "end",
    mono: true,
    cell: (j) => j.delivered ?? dash,
  },
  {
    id: "change",
    header: "Last change",
    width: 140,
    cell: (j) => <Author by={j.by} when={j.when} />,
  },
];

const review = (id: string) => (
  <Button size="sm" render={<a href={`#messaging/review/${id}`} />}>
    Review
  </Button>
);

const when = (text: string) => <span className="af-mono af-muted">{text}</span>;

export function HomeScreen() {
  return (
    <Console view="messaging" page="home">
      <PageHeader
        title="Home"
        actions={
          <Button render={<a href="#messaging/contacts/import" />}>
            <Ico name="upload" />
            Import contacts
          </Button>
        }
      />
      <Alert
        tone="warn"
        title={
          <>
            DMARC is <AlertMark>not published</AlertMark> for mail.example.com.
          </>
        }
      >
        Large receivers apply their own policy to journey mail until it is.{" "}
        <a href="#infrastructure/domains">Open in Infrastructure</a>
      </Alert>
      <Metrics>
        <Metric
          href="#messaging/journeys"
          icon={<Ico name="route" />}
          label="Live journeys"
          value="2"
          detail="1 paused, 1 draft"
        />
        <Metric
          href="#messaging/contacts"
          icon={<Ico name="users" />}
          label="In a journey now"
          value="1,251"
          detail="of 21,996 contacts"
        />
        <Metric
          href="#infrastructure/messages"
          icon={<Ico name="send" />}
          label="Sent, 7 days"
          value="9,812"
          detail="+12%"
          tone="ok"
        />
        <Metric
          href="#infrastructure/messages"
          icon={<Ico name="ok" />}
          label="Delivered, 7 days"
          value="98.4"
          unit="%"
          detail="139 deferred, 18 returned"
        />
      </Metrics>
      <div className="af-columns af-columns--lead">
        <Card title="Waiting on you" aside={<span className="af-count">3</span>}>
          <ItemList
            items={[
              "Welcome to Acme, {first_name}",
              "Your first campaign in five minutes",
              "What teams send in their first week",
            ].map((title, index) => ({
              id: String(index + 1),
              lead: <AuthorAvatar by={CLAUDE} />,
              title,
              detail: "Welcome series. Claude Code, Ana Souza asked, 14:30",
              end: review(String(index + 1)),
            }))}
          />
        </Card>
        <Card
          title="Agents"
          aside={
            <Button variant="ghost" size="sm" render={<a href="#settings/agents" />}>
              All agents
            </Button>
          }
        >
          <ItemList
            items={[
              {
                id: "1",
                lead: <AuthorAvatar by={CLAUDE} />,
                title: "Asked for review of November product update",
                detail: "Claude Code, Ana Souza",
                end: when("14:44"),
              },
              {
                id: "2",
                lead: <AuthorAvatar by={CLAUDE} />,
                title: "Proposed the import of trial-signups-nov.csv",
                detail: "Claude Code, Ana Souza",
                end: when("14:38"),
              },
              {
                id: "3",
                lead: <AuthorAvatar by={CURSOR} />,
                title: "Changed Win back to version 3",
                detail: "Cursor, Tiago Ferraz",
                end: when("13:58"),
              },
            ]}
          />
        </Card>
      </div>
      <div className="af-stack">
        <Toolbar
          end={
            <Button variant="ghost" size="sm" render={<a href="#messaging/journeys" />}>
              All journeys
            </Button>
          }
        >
          <h2>Journeys</h2>
        </Toolbar>
        <DataTable
          label="Journeys"
          columns={HOME_COLUMNS}
          rows={JOURNEYS.slice(0, 4)}
          rowKey={(j) => j.name}
          rowHref={(j) => `#messaging/journeys/${j.name}`}
        />
      </div>
    </Console>
  );
}
