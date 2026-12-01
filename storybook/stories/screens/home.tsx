import {
  Alert,
  AlertMark,
  Avatar,
  Button,
  Card,
  type Column,
  DataTable,
  Dialog,
  Field,
  FileDrop,
  FilterChip,
  Input,
  ItemList,
  Metric,
  Metrics,
  PageHeader,
  RadioGroup,
  Status,
  type StatusKind,
  Toolbar,
} from "@afluem/react";
import { useRef, useState } from "react";
import { Console, Ico } from "./console.tsx";
import { Author, footer, JOURNEYS, type Journey, Search } from "./lists.tsx";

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
            <Button>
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
          detail="of 6,480 contacts"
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

type Contact = {
  email: string;
  name: string;
  company: string;
  list: string;
  status: StatusKind;
  word: string;
  journey: string | null;
};

const CONTACTS: Contact[] = [
  {
    email: "lena@example.org",
    name: "Lena",
    company: "Northfield",
    list: "Trial sign-ups, November",
    status: "ok",
    word: "Subscribed",
    journey: "Welcome series",
  },
  {
    email: "rafael@example.net",
    name: "Rafael",
    company: "Casa Lume",
    list: "Trial sign-ups, November",
    status: "ok",
    word: "Subscribed",
    journey: "Welcome series",
  },
  {
    email: "kim@example.com",
    name: "Kim",
    company: "Orbit Labs",
    list: "Customers",
    status: "ok",
    word: "Subscribed",
    journey: "Renewal reminders",
  },
  {
    email: "noor@example.org",
    name: "Noor",
    company: "Fernhill",
    list: "Customers",
    status: "unknown",
    word: "Unsubscribed",
    journey: null,
  },
  {
    email: "ola@example.net",
    name: "Ola",
    company: "Brightside",
    list: "Customers",
    status: "fail",
    word: "Suppressed",
    journey: null,
  },
];

const CONTACT_COLUMNS: Column<Contact>[] = [
  { id: "email", header: "Email", cell: (c) => c.email },
  { id: "name", header: "First name", width: 120, cell: (c) => c.name },
  {
    id: "company",
    header: "Company",
    width: 140,
    cell: (c) => <span className="af-muted">{c.company}</span>,
  },
  { id: "list", header: "List", width: 220, cell: (c) => c.list },
  {
    id: "status",
    header: "Status",
    width: 140,
    cell: (c) => (
      <Status
        status={c.status}
        icon={c.status === "unknown" ? <Ico name="ban" size={14} /> : undefined}
      >
        {c.word}
      </Status>
    ),
  },
  { id: "journey", header: "In journey", width: 170, cell: (c) => c.journey ?? dash },
];

export function ContactsImportScreen() {
  const [open, setOpen] = useState(true);
  const [file, setFile] = useState<{ name: string; detail: string } | undefined>({
    name: "trial-signups-nov.csv",
    detail: "1,240 rows, 6 columns",
  });
  const [consent, setConsent] = useState("account");
  const list = useRef<HTMLInputElement>(null);
  return (
    <Console view="messaging" page="contacts">
      <PageHeader
        title="Contacts"
        count="6,480"
        actions={
          <>
            <Button>Export CSV</Button>
            <Button variant="primary" onClick={() => setOpen(true)}>
              <Ico name="upload" />
              Import contacts
            </Button>
          </>
        }
      />
      <Toolbar>
        <Search label="Search email or name" />
        <FilterChip label="List" />
        <FilterChip label="Status" />
        <FilterChip label="In journey" />
      </Toolbar>
      <DataTable
        label="Contacts"
        columns={CONTACT_COLUMNS}
        rows={CONTACTS}
        rowKey={(c) => c.email}
        rowHref={(c) => `#messaging/contacts/${c.email}`}
        rowNavigation
        footer={footer(6480)}
      />
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Popup wide initialFocus={list}>
          <Dialog.Body className="af-form">
            <Dialog.Title>Import contacts</Dialog.Title>
            <FileDrop
              label="Drop a CSV file here"
              accept=".csv,text/csv"
              file={file}
              onFiles={([picked]) =>
                picked && setFile({ name: picked.name, detail: `${picked.size} bytes` })
              }
              onRemove={() => setFile(undefined)}
            />
            <Field label="Add to list">
              <Input ref={list} defaultValue="Trial sign-ups, November" />
            </Field>
            <RadioGroup
              label="Consent"
              value={consent}
              onValueChange={setConsent}
              options={[
                { value: "account", label: "Onboarding and account mail only" },
                {
                  value: "marketing",
                  label: (
                    <>
                      Marketing, from the column <span className="af-mono">opted_in</span>
                    </>
                  ),
                },
              ]}
            />
            <p>Adds 1,225 contacts. 12 duplicates and 3 invalid addresses are skipped.</p>
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button>Cancel</Button>} />
            <Button variant="primary" disabled={!file}>
              Import 1,225 contacts
            </Button>
          </Dialog.Footer>
        </Dialog.Popup>
      </Dialog.Root>
    </Console>
  );
}
