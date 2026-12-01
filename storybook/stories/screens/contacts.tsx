import {
  Alert,
  AlertMark,
  AuthorAvatar,
  Avatar,
  Button,
  Card,
  Checkbox,
  type Column,
  DataTable,
  Dialog,
  Field,
  FileAttachment,
  FileDrop,
  FilterChip,
  Input,
  Menu,
  Message,
  Metric,
  Metrics,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  Readout,
  Select,
  Status,
  type StatusKind,
  Tabs,
  Thread,
  Toolbar,
  useToast,
} from "@afluem/react";
import { type ReactNode, useRef, useState } from "react";
import { CLAUDE } from "./agents.tsx";
import { Console, Ico } from "./console.tsx";
import { footer, Search } from "./lists.tsx";

const dash = <span className="af-muted">-</span>;
const mono = (text: string) => <span className="af-mono">{text}</span>;

export const TOPIC_NAMES = ["Product updates", "Offers", "Tips", "Events"];

type State = { status: StatusKind; word: string; ban?: boolean };

const SUBSCRIBED: State = { status: "ok", word: "Subscribed" };
const UNSUBSCRIBED: State = { status: "unknown", word: "Unsubscribed", ban: true };
const BOUNCED: State = { status: "fail", word: "Bounced" };
const COMPLAINED: State = { status: "warn", word: "Complained" };
const STOPPED: State = { status: "unknown", word: "Suppressed", ban: true };

const state = (s: State) => (
  <Status status={s.status} icon={s.ban ? <Ico name="ban" size={14} /> : undefined}>
    {s.word}
  </Status>
);

type Contact = {
  id: string;
  name?: string;
  email: string;
  topics: string[];
  state: State;
  added: string;
  activity?: string;
  when?: string;
};

const CONTACTS: Contact[] = [
  {
    id: "con_000006",
    name: "Kim Park",
    email: "kim@example.com",
    topics: ["Offers"],
    state: SUBSCRIBED,
    added: "2026-11-28",
  },
  {
    id: "con_021996",
    name: "Nikos Kaplan",
    email: "nikoskaplan2@example.net",
    topics: ["Product updates", "Tips"],
    state: SUBSCRIBED,
    added: "2026-11-25",
  },
  {
    id: "con_021995",
    name: "Selin Vasquez",
    email: "selin.vasquez@example.org",
    topics: ["Product updates", "Offers"],
    state: SUBSCRIBED,
    added: "2026-11-22",
    activity: "Delivered",
    when: "11-24",
  },
  {
    id: "con_021994",
    name: "Sara Serrano",
    email: "sara.serrano@example.com",
    topics: ["Offers", "Tips"],
    state: SUBSCRIBED,
    added: "2026-11-21",
    activity: "Opened",
    when: "11-24",
  },
  {
    id: "con_000004",
    name: "Priya Nair",
    email: "priya@example.com",
    topics: ["Offers", "Tips"],
    state: COMPLAINED,
    added: "2026-07-19",
    activity: "Marked as spam",
    when: "11-24",
  },
  {
    id: "con_021990",
    email: "olgagarcia@example.com",
    topics: ["Offers", "Events"],
    state: SUBSCRIBED,
    added: "2026-11-19",
    activity: "Delivered",
    when: "11-24",
  },
  {
    id: "con_000007",
    name: "Tomas Becker",
    email: "tomas@example.org",
    topics: ["Product updates"],
    state: STOPPED,
    added: "2026-04-02",
    activity: "Opened",
    when: "11-03",
  },
  {
    id: "con_021987",
    name: "Yara Rossi",
    email: "yara.rossi2@example.com",
    topics: ["Product updates", "Offers"],
    state: SUBSCRIBED,
    added: "2026-11-19",
    activity: "Clicked",
    when: "11-24",
  },
  {
    id: "con_000003",
    name: "Joao Mendes",
    email: "joao@example.org",
    topics: ["Product updates"],
    state: BOUNCED,
    added: "2026-06-03",
    activity: "Returned",
    when: "10-06",
  },
  {
    id: "con_000005",
    name: "Marta Silveira",
    email: "marta@example.net",
    topics: [],
    state: UNSUBSCRIBED,
    added: "2026-06-03",
    activity: "Unsubscribed",
    when: "11-03",
  },
];

const CONTACT_COLUMNS: Column<Contact>[] = [
  { id: "person", header: "Person", cell: (c) => c.name ?? c.email },
  { id: "email", header: "Email", width: 250, cell: (c) => c.email },
  {
    id: "topics",
    header: "Topics",
    width: 230,
    cell: (c) => (c.topics.length > 0 ? c.topics.join(", ") : dash),
  },
  { id: "status", header: "Status", width: 140, cell: (c) => state(c.state) },
  { id: "added", header: "Added, UTC", width: 120, align: "end", mono: true, cell: (c) => c.added },
  {
    id: "activity",
    header: "Last activity",
    width: 170,
    cell: (c) =>
      c.activity ? (
        <>
          {c.activity} <span className="af-mono af-muted">{c.when}</span>
        </>
      ) : (
        dash
      ),
  },
];

const count = (n: string) => <span className="af-count">{n}</span>;

function TopicChoices({
  checked,
  onChange,
  left = {},
  label = "Topics",
  hideLabel = false,
}: {
  checked: string[];
  onChange: (next: string[]) => void;
  left?: Record<string, string>;
  label?: string;
  hideLabel?: boolean;
}) {
  return (
    <fieldset className="af-choices">
      <legend className={hideLabel ? "af-sr" : "af-field-label"}>{label}</legend>
      {TOPIC_NAMES.map((topic) => {
        const gone = left[topic] && !checked.includes(topic) ? left[topic] : undefined;
        return (
          <Checkbox
            key={topic}
            label={topic}
            hint={gone ? `Unsubscribed ${gone}. Only they can subscribe again.` : undefined}
            disabled={gone !== undefined}
            checked={checked.includes(topic)}
            onChange={(event) =>
              onChange(
                event.currentTarget.checked
                  ? TOPIC_NAMES.filter((t) => t === topic || checked.includes(t))
                  : checked.filter((t) => t !== topic),
              )
            }
          />
        );
      })}
    </fieldset>
  );
}

function AddContact() {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const first = useRef<HTMLInputElement>(null);
  const toast = useToast();
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger render={<Button />}>
        <Ico name="plus" />
        Add contact
      </Dialog.Trigger>
      <Dialog.Popup initialFocus={first}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const email = new FormData(event.currentTarget).get("email");
            setOpen(false);
            toast.add({ kind: "ok", title: `Added ${String(email)}` });
          }}
        >
          <Dialog.Body className="af-form">
            <Dialog.Title>Add contact</Dialog.Title>
            <Field label="Email">
              <Input ref={first} name="email" type="email" required />
            </Field>
            <Field label="Name">
              <Input name="name" />
            </Field>
            <TopicChoices checked={picked} onChange={setPicked} />
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
            <Button variant="primary" type="submit">
              Add contact
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

export function ContactsScreen() {
  const [topic, setTopic] = useState<string>();
  return (
    <Console view="messaging" page="contacts">
      <PageHeader
        crumbs="Messaging"
        title="Contacts"
        count="21,996"
        actions={
          <>
            <AddContact />
            <Button variant="primary" render={<a href="#messaging/contacts/import" />}>
              <Ico name="upload" />
              Import
            </Button>
          </>
        }
      />
      <Tabs
        label="Contacts"
        current="all"
        tabs={[
          { id: "all", label: <>All{count("21,996")}</>, href: "#messaging/contacts" },
          {
            id: "subscribed",
            label: <>Subscribed{count("20,512")}</>,
            href: "#messaging/contacts?status=subscribed",
          },
          {
            id: "unsubscribed",
            label: <>Unsubscribed{count("1,184")}</>,
            href: "#messaging/contacts?status=unsubscribed",
          },
          {
            id: "suppressed",
            label: <>Suppressed{count("300")}</>,
            href: "#messaging/contacts?status=suppressed",
          },
        ]}
      />
      <Toolbar>
        <Search label="Search name or email" />
        {topic ? (
          <FilterChip label="Topic" value={topic} onRemove={() => setTopic(undefined)} />
        ) : (
          <Menu.Root>
            <Menu.Trigger render={<FilterChip label="Topic" />} />
            <Menu.Popup align="start">
              {TOPIC_NAMES.map((t) => (
                <Menu.Item key={t} onClick={() => setTopic(t)}>
                  {t}
                </Menu.Item>
              ))}
            </Menu.Popup>
          </Menu.Root>
        )}
      </Toolbar>
      <DataTable
        label="Contacts"
        columns={CONTACT_COLUMNS}
        rows={CONTACTS}
        rowKey={(c) => c.id}
        rowHref={(c) => `#messaging/contacts/${c.id}`}
        rowNavigation
        footer={footer(21996, true)}
      />
    </Console>
  );
}

type Received = { id: string; name: string; topic: string; sent: string; outcome: State };

const RECEIVED_COLUMNS: Column<Received>[] = [
  { id: "name", header: "Newsletter", cell: (r) => r.name },
  { id: "topic", header: "Topic", width: 170, cell: (r) => r.topic },
  { id: "sent", header: "Sent, UTC", width: 130, align: "end", mono: true, cell: (r) => r.sent },
  { id: "outcome", header: "Outcome", width: 160, cell: (r) => state(r.outcome) },
];

const OPENED: State = { status: "ok", word: "Opened" };
const DELIVERED: State = { status: "ok", word: "Delivered" };
const RETURNED: State = { status: "fail", word: "Returned" };

type Person = {
  name: string;
  email: string;
  state: State;
  topics: string[];
  left: Record<string, string>;
  added: string;
  zone?: string;
  source: string;
  activity: string;
  activityWord: string;
  received: Received[];
};

const RAFAEL: Person = {
  name: "Rafael Costa",
  email: "rafael@example.net",
  state: SUBSCRIBED,
  topics: ["Product updates", "Offers"],
  left: { Tips: "2026-10-27" },
  added: "2026-06-03",
  zone: "America/Sao_Paulo",
  source: "Import, customers-2026-06.csv",
  activity: "2026-11-24",
  activityWord: "Delivered",
  received: [
    {
      id: "nl_09",
      name: "Black Friday: 30% off monthly plans",
      topic: "Offers",
      sent: "11-24 09:00",
      outcome: DELIVERED,
    },
    {
      id: "nl_04",
      name: "October product update",
      topic: "Product updates",
      sent: "11-03 09:00",
      outcome: DELIVERED,
    },
    {
      id: "nl_05",
      name: "What teams send in their first week",
      topic: "Tips",
      sent: "10-27 14:00",
      outcome: UNSUBSCRIBED,
    },
    {
      id: "nl_06",
      name: "Q3 changelog",
      topic: "Product updates",
      sent: "10-06 09:00",
      outcome: OPENED,
    },
    {
      id: "nl_12",
      name: "September product update",
      topic: "Product updates",
      sent: "09-29 09:00",
      outcome: DELIVERED,
    },
    {
      id: "nl_13",
      name: "Autumn offer: two months free",
      topic: "Offers",
      sent: "09-22 09:00",
      outcome: OPENED,
    },
  ],
};

const JOAO: Person = {
  name: "Joao Mendes",
  email: "joao@example.org",
  state: BOUNCED,
  topics: ["Product updates"],
  left: {},
  added: "2026-06-03",
  zone: "Europe/Lisbon",
  source: "Import, customers-2026-06.csv",
  activity: "2026-10-06",
  activityWord: "Returned",
  received: [
    {
      id: "nl_06",
      name: "Q3 changelog",
      topic: "Product updates",
      sent: "10-06 09:00",
      outcome: RETURNED,
    },
    {
      id: "nl_12",
      name: "September product update",
      topic: "Product updates",
      sent: "09-29 09:00",
      outcome: DELIVERED,
    },
  ],
};

function TopicsCard({ p }: { p: Person }) {
  const [picked, setPicked] = useState(p.topics);
  const toast = useToast();
  const dirty = picked.length !== p.topics.length || picked.some((t) => !p.topics.includes(t));
  return (
    <Card
      title="Topics"
      padded
      aside={
        <Button
          size="sm"
          disabled={!dirty}
          onClick={() => toast.add({ kind: "ok", title: `Saved the topics of ${p.name}` })}
        >
          Save topics
        </Button>
      }
    >
      <TopicChoices checked={picked} onChange={setPicked} left={p.left} hideLabel />
    </Card>
  );
}

export function ContactScreen({ suppressed = false }: { suppressed?: boolean } = {}) {
  const p = suppressed ? JOAO : RAFAEL;
  return (
    <Console view="messaging" page="contacts">
      <PageHeader
        crumbs="Contacts"
        title={p.name}
        description={
          <>
            {p.email} {state(p.state)}
          </>
        }
      />
      {suppressed ? (
        <Alert
          tone="fail"
          title={
            <>
              {p.email} <AlertMark>bounced</AlertMark> on 2026-10-06.
            </>
          }
        >
          Q3 changelog, dsn:5.1.1. Newsletters leave the address out while the record stands.{" "}
          <a href={`#infrastructure/suppressions/${p.email}`}>Open in Infrastructure</a>
        </Alert>
      ) : null}
      <div className="af-split">
        <div className="af-stack af-stack--loose">
          <TopicsCard p={p} />
          <Card title="Received" aside={<p>{p.received.length}</p>}>
            <DataTable
              bare
              label="Received"
              columns={RECEIVED_COLUMNS}
              rows={p.received}
              rowKey={(r) => r.id}
              rowHref={(r) => `#messaging/newsletters/${r.id}/report`}
            />
          </Card>
        </div>
        <Panel label="Contact">
          <PanelSection title="Contact">
            <PanelRow label="Email">{p.email}</PanelRow>
            <PanelRow label="Name">{p.name}</PanelRow>
            <PanelRow label="Time zone">{p.zone ? mono(p.zone) : dash}</PanelRow>
            <PanelRow label="Added" note={p.source}>
              {mono(p.added)}
            </PanelRow>
            <PanelRow label="Last activity" note={p.activityWord}>
              {mono(p.activity)}
            </PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}

type Column_ = { name: string; samples: string; field: string };

const FIELDS = [
  ["email", "Email"],
  ["name", "Name"],
  ["first_name", "First name"],
  ["last_name", "Last name"],
  ["custom", "Custom field"],
  ["ignore", "Leave out"],
] as const;

const FILE_COLUMNS: Column_[] = [
  { name: "email", samples: "noa.brenner@example.com, ilse.iversen@example.net", field: "email" },
  { name: "first_name", samples: "Noa, Ilse, Tobias", field: "first_name" },
  { name: "last_name", samples: "Brenner, Iversen, Prieto", field: "last_name" },
  { name: "company", samples: "Northfield, Casa Lume, Orbit Labs", field: "custom" },
  { name: "plan", samples: "trial, trial, trial", field: "custom" },
  { name: "signed_up_at", samples: "2026-11-01, 2026-11-02, 2026-11-03", field: "custom" },
];

type Row = Record<string, string>;

const FIRST_ROWS: Row[] = [
  {
    email: "noa.brenner@example.com",
    first_name: "Noa",
    last_name: "Brenner",
    company: "Northfield",
    plan: "trial",
    signed_up_at: "2026-11-01",
  },
  {
    email: "ilse.iversen@example.net",
    first_name: "Ilse",
    last_name: "Iversen",
    company: "Casa Lume",
    plan: "trial",
    signed_up_at: "2026-11-02",
  },
  {
    email: "tobias.prieto@example.org",
    first_name: "Tobias",
    last_name: "Prieto",
    company: "Orbit Labs",
    plan: "trial",
    signed_up_at: "2026-11-03",
  },
];

const PREVIEW_COLUMNS: Column<Row>[] = FILE_COLUMNS.map((c) => ({
  id: c.name,
  header: c.name,
  mono: true,
  cell: (r) => r[c.name] ?? "",
}));

type Skip = { row: number; value: string; reason: string };

const SKIPPED: Skip[] = [
  { row: 6, value: "kai.jovanovic@example.net", reason: "Duplicate address" },
  { row: 13, value: "emil.strand@example.org", reason: "Duplicate address" },
  { row: 41, value: "lior.holm38@example.org", reason: "Duplicate address" },
  { row: 61, value: "maria@exmaple", reason: "Invalid address" },
  { row: 121, value: "joao@", reason: "Invalid address" },
  { row: 201, value: "", reason: "Empty address" },
];

const SKIP_COLUMNS: Column<Skip>[] = [
  { id: "row", header: "Row", width: 80, align: "end", mono: true, cell: (s) => String(s.row) },
  {
    id: "value",
    header: "Address",
    mono: true,
    cell: (s) => (s.value ? s.value : <span className="af-muted">Empty</span>),
  },
  { id: "reason", header: "Reason", width: 200, cell: (s) => s.reason },
];

const byAgent = (
  <span className="af-author">
    <AuthorAvatar by={CLAUDE} />
    Mapped by Claude Code, Ana Souza
  </span>
);

function ImportResult({ topics, fields }: { topics: string[]; fields: string[] }) {
  return (
    <>
      <PageHeader
        crumbs="Contacts"
        title="trial-signups-nov.csv"
        mono
        description="Imported by Ana Souza, 11-30 14:41 UTC"
        actions={<Button render={<a href="#messaging/contacts" />}>All contacts</Button>}
      />
      <Metrics>
        <Metric label="Added" value="232" detail="New contacts" />
        <Metric label="Updated" value="13" detail="Name and topics" />
        <Metric label="Skipped" value="6" detail="3 duplicate, 3 invalid" />
      </Metrics>
      <div className="af-split">
        <Card title="Skipped" aside={<p>6</p>}>
          <DataTable
            bare
            label="Skipped rows"
            columns={SKIP_COLUMNS}
            rows={SKIPPED}
            rowKey={(s) => String(s.row)}
          />
        </Card>
        <Panel label="Import">
          <PanelSection title="Topics">
            {topics.length > 0 ? (
              topics.map((t) => <PanelRow key={t} label={t} />)
            ) : (
              <PanelRow label="None" />
            )}
          </PanelSection>
          <PanelSection title="Columns">
            {FILE_COLUMNS.map((c, k) => (
              <PanelRow key={c.name} label={mono(c.name)}>
                {FIELDS.find(([value]) => value === fields[k])?.[1]}
              </PanelRow>
            ))}
          </PanelSection>
          <PanelSection title="Who">
            <PanelRow label={byAgent}>{mono("14:38")}</PanelRow>
            <PanelRow
              label={
                <span className="af-author">
                  <Avatar kind="person" name="Ana Souza" />
                  Confirmed by Ana Souza
                </span>
              }
            >
              {mono("14:41")}
            </PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </>
  );
}

const list = (items: ReactNode[]) =>
  items.flatMap((item, k) => [
    k === 0 ? null : k === items.length - 1 ? " and " : ", ",
    <span key={String(k)}>{item}</span>,
  ]);

export function ContactImportScreen({ done = false }: { done?: boolean } = {}) {
  const [fields, setFields] = useState(FILE_COLUMNS.map((c) => c.field));
  const [topics, setTopics] = useState<string[]>(done ? ["Product updates", "Tips"] : []);
  const [imported, setImported] = useState(done);
  const emails = fields.filter((f) => f === "email").length;
  const mapping: Column<Column_>[] = [
    { id: "name", header: "Column", width: 180, mono: true, cell: (c) => c.name },
    {
      id: "samples",
      header: "First values",
      cell: (c) => <span className="af-muted">{c.samples}</span>,
    },
    {
      id: "field",
      header: "Maps to",
      width: 190,
      cell: (c) => {
        const k = FILE_COLUMNS.indexOf(c);
        return (
          <Select
            aria-label={`Field for ${c.name}`}
            value={fields[k]}
            onChange={(event) => {
              const value = event.currentTarget.value;
              setFields((current) => current.map((f, i) => (i === k ? value : f)));
            }}
          >
            {FIELDS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Select>
        );
      },
    },
  ];
  if (imported) {
    return (
      <Console view="messaging" page="contacts">
        <ImportResult topics={topics} fields={fields} />
      </Console>
    );
  }
  return (
    <Console view="messaging" page="contacts">
      <PageHeader
        crumbs="Contacts"
        title="trial-signups-nov.csv"
        mono
        description="251 rows, 6 columns"
        actions={
          <>
            <Button render={<a href="#messaging/contacts" />}>Cancel</Button>
            <Button variant="primary" disabled={emails !== 1} onClick={() => setImported(true)}>
              Import 245 contacts
            </Button>
          </>
        }
      />
      <div className="af-split">
        <div className="af-stack af-stack--loose">
          <Thread>
            <Message from={CLAUDE} time="14:38">
              <p>I read the file. Nothing is imported until you confirm.</p>
              <FileAttachment name="trial-signups-nov.csv" detail="251 rows, 6 columns, 17 KB">
                <DataTable
                  bare
                  layout="auto"
                  label="First rows of trial-signups-nov.csv"
                  columns={PREVIEW_COLUMNS}
                  rows={FIRST_ROWS}
                  rowKey={(r) => r.email ?? ""}
                />
              </FileAttachment>
              <Readout
                items={[
                  {
                    id: "new",
                    tone: "ok",
                    title: "232 new contacts",
                    detail: "Not in the workspace yet.",
                  },
                  {
                    id: "existing",
                    tone: "ok",
                    title: "13 addresses are already contacts",
                    detail: "I update their names and add the topics, except a topic they left.",
                  },
                  {
                    id: "duplicates",
                    tone: "warn",
                    title: "3 duplicate rows",
                    detail: (
                      <>
                        I kept the last row for each address. Rows{" "}
                        {list(["6", "13", "41"].map(mono))}.
                      </>
                    ),
                  },
                  {
                    id: "invalid",
                    tone: "fail",
                    title: "3 invalid addresses",
                    detail: (
                      <>
                        {mono("maria@exmaple")}, {mono("joao@")} and one empty cell. I left them
                        out.
                      </>
                    ),
                  },
                  {
                    id: "suppressed",
                    tone: "warn",
                    title: "1 suppressed address",
                    detail: "I import it; no mail goes to it while its record stands.",
                  },
                  {
                    id: "columns",
                    tone: "ok",
                    title: "6 columns mapped",
                    detail: (
                      <>
                        {mono("email")} to Email, {mono("first_name")} and {mono("last_name")} to
                        the name, the other three to custom fields.
                      </>
                    ),
                  },
                ]}
              />
            </Message>
          </Thread>
          <Card title="Columns">
            {emails !== 1 ? <Alert tone="warn" title="Exactly one column maps to Email." /> : null}
            <DataTable
              bare
              label="Columns"
              columns={mapping}
              rows={FILE_COLUMNS}
              rowKey={(c) => c.name}
            />
          </Card>
        </div>
        <Panel label="Import">
          <PanelSection title="Topics">
            <TopicChoices checked={topics} onChange={setTopics} label="Every contact gets" />
          </PanelSection>
          <PanelSection title="Summary">
            <PanelRow label="Adds">
              <b className="af-mono">232</b>
            </PanelRow>
            <PanelRow label="Updates">{mono("13")}</PanelRow>
            <PanelRow label="Skips">{mono("6")}</PanelRow>
          </PanelSection>
          <PanelSection title="Proposed by">
            <PanelRow label={byAgent}>{mono("14:38")}</PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}

export function ContactImportStartScreen() {
  const [file, setFile] = useState<{ name: string; detail: string }>();
  return (
    <Console view="messaging" page="contacts">
      <PageHeader crumbs="Contacts" title="Import contacts" />
      <div className="af-narrow">
        <FileDrop
          label="Drop a CSV file here"
          accept=".csv,text/csv"
          file={file}
          onFiles={([picked]) =>
            picked && setFile({ name: picked.name, detail: `${Math.ceil(picked.size / 1024)} KB` })
          }
          onRemove={() => setFile(undefined)}
        />
      </div>
    </Console>
  );
}
