import {
  Alert,
  AlertMark,
  Avatar,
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
          <>
            <Button render={<a href="#messaging/contacts/import" />}>
              <Ico name="upload" />
              Import contacts
            </Button>
            <Button variant="primary">
              <Ico name="chat" />
              Ask the agent
            </Button>
          </>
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
              lead: <Avatar kind="agent" />,
              title,
              detail: "Welcome series. Requested by Ana Souza, 14:30",
              end: review(String(index + 1)),
            }))}
          />
        </Card>
        <Card
          title="Agent"
          aside={
            <Button variant="ghost" size="sm" render={<a href="#messaging/agent" />}>
              All chats
            </Button>
          }
        >
          <ItemList
            items={[
              {
                id: "1",
                lead: <Avatar kind="person" name="Ana Souza" />,
                title: "Welcome series for November trials",
                end: when("14:02"),
              },
              {
                id: "2",
                lead: <Avatar kind="person" name="Tiago Ferraz" />,
                title: "Win back quiet trials",
                end: when("Yesterday"),
              },
              {
                id: "3",
                lead: <Avatar kind="person" name="Carla Mendes" />,
                title: "Black Friday reminder",
                end: when("27 Nov"),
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
