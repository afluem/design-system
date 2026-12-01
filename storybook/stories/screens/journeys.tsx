import {
  type Author,
  AuthorAvatar,
  AuthorShare,
  Avatar,
  authorName,
  BarChart,
  type BarSeries,
  Button,
  Card,
  type CheckGroup,
  Checklist,
  type Column,
  DataTable,
  Dialog,
  EditorBlock,
  EditorRow,
  EmailMeta,
  Field,
  Input,
  Journey,
  JourneyBranch,
  JourneyEdge,
  JourneyExit,
  type JourneyFact,
  JourneyNode,
  JourneyPath,
  KeyValue,
  Legend,
  ListSearch,
  Metric,
  Metrics,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  Status,
  type StatusKind,
  Tabs,
  TemplateEditor,
  Timeline,
  Toolbar,
  Tooltip,
} from "@afluem/react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { CLAUDE, CURSOR } from "./agents.tsx";
import { Console, Ico } from "./console.tsx";

const HELVETICA = "Helvetica, Arial, sans-serif";
const dash = <span className="af-muted">-</span>;
const mono = (text: string) => <span className="af-mono">{text}</span>;
const by = (name: Author) => <AuthorAvatar by={name} />;

type Status4 = "draft" | "review" | "live" | "paused";

const STATUS: Record<Status4, { kind: StatusKind; word: string }> = {
  draft: { kind: "unknown", word: "Draft" },
  review: { kind: "info", word: "In review" },
  live: { kind: "ok", word: "Live" },
  paused: { kind: "warn", word: "Paused" },
};

function StatusWord({ status }: { status: Status4 }) {
  return (
    <Status
      status={STATUS[status].kind}
      icon={status === "paused" ? <Ico name="pause" size={14} /> : undefined}
    >
      {STATUS[status].word}
    </Status>
  );
}

type Row = {
  id: string;
  name: string;
  by: string;
  status: Status4;
  failed?: number;
  trigger: string;
  topic: string;
  inside?: string;
  sent?: string;
  result?: string;
  resultWord?: string;
};

const ROWS: Row[] = [
  {
    id: "trial-onboarding",
    name: "Trial onboarding",
    by: "Claude Code, Ana Souza; Tiago Ferraz turned it on",
    status: "live",
    trigger: "Event trial.started",
    topic: "Tips",
    inside: "44",
    sent: "1,344",
    result: "30.7%",
    resultWord: "converted",
  },
  {
    id: "renewal-reminders",
    name: "Renewal reminders",
    by: "Built by Ana Souza, turned on by Ana Souza",
    status: "paused",
    trigger: "7 days before renews_on",
    topic: "Product updates",
    inside: "60",
    sent: "1,263",
    result: "15.2%",
    resultWord: "clicked",
  },
  {
    id: "win-back",
    name: "Win back",
    by: "Cursor, Tiago Ferraz",
    status: "review",
    failed: 1,
    trigger: "Event subscription.canceled",
    topic: "Offers",
  },
  {
    id: "event-follow-up",
    name: "Event follow-up",
    by: "Built by Ana Souza",
    status: "draft",
    failed: 1,
    trigger: "Event webinar.attended",
    topic: "Events",
  },
];

const ROW_COLUMNS: Column<Row>[] = [
  { id: "name", header: "Journey", cell: (r) => r.name, detail: (r) => r.by },
  {
    id: "status",
    header: "Status",
    width: 150,
    cell: (r) => <StatusWord status={r.status} />,
    detail: (r) =>
      r.failed ? (
        <span className="af-fail">{`${r.failed} failed ${r.failed === 1 ? "check" : "checks"}`}</span>
      ) : undefined,
  },
  { id: "trigger", header: "Trigger", width: 230, cell: (r) => r.trigger, detail: (r) => r.topic },
  {
    id: "inside",
    header: "In it now",
    width: 100,
    align: "end",
    mono: true,
    cell: (r) => r.inside ?? dash,
  },
  {
    id: "sent",
    header: "Emails sent",
    width: 110,
    align: "end",
    mono: true,
    cell: (r) => r.sent ?? dash,
  },
  {
    id: "result",
    header: "Result",
    width: 120,
    align: "end",
    mono: true,
    cell: (r) => r.result ?? dash,
    detail: (r) => r.resultWord,
  },
];

const openHref = (r: Row) =>
  r.status === "review"
    ? `#messaging/journeys/${r.id}/checks`
    : r.status === "draft"
      ? `#messaging/journeys/${r.id}`
      : `#messaging/journeys/${r.id}/report`;

const count = (word: string, n: number) => (
  <>
    {word}
    <span className="af-count">{n}</span>
  </>
);

export function JourneysScreen() {
  const [q, setQ] = useState("");
  return (
    <Console view="messaging" page="journeys">
      <PageHeader
        crumbs="Messaging"
        title="Journeys"
        count={4}
        actions={
          <Button variant="primary" render={<a href="#messaging/journeys/new" />}>
            <Ico name="plus" />
            New journey
          </Button>
        }
      />
      <Tabs
        label="Journeys"
        current="all"
        tabs={[
          { id: "all", label: count("All", 4), href: "#messaging/journeys" },
          { id: "draft", label: count("Drafts", 1), href: "#messaging/journeys?status=draft" },
          {
            id: "review",
            label: count("In review", 1),
            href: "#messaging/journeys?status=in_review",
          },
          { id: "live", label: count("Live", 1), href: "#messaging/journeys?status=live" },
          { id: "paused", label: count("Paused", 1), href: "#messaging/journeys?status=paused" },
        ]}
      />
      <Toolbar>
        <ListSearch value={q} onSearch={setQ} label="Search journeys" />
      </Toolbar>
      <DataTable
        label="Journeys"
        columns={ROW_COLUMNS}
        rows={ROWS}
        rowKey={(r) => r.id}
        rowHref={openHref}
        rowNavigation
      />
    </Console>
  );
}

type Tab = "journey" | "checks" | "report" | "contacts";

function Frame({
  name,
  status,
  line,
  current,
  checks,
  actions,
  children,
}: {
  name: string;
  status: Status4;
  line: string;
  current: Tab;
  checks: number;
  actions: ReactNode;
  children: ReactNode;
}) {
  const base = `#messaging/journeys/${name.toLowerCase().replace(/\s+/g, "-")}`;
  const started = status === "live" || status === "paused";
  return (
    <Console view="messaging" page="journeys">
      <PageHeader
        crumbs="Journeys"
        title={name}
        description={
          <>
            {line} <StatusWord status={status} />
          </>
        }
        actions={actions}
      />
      <Tabs
        label="Journey"
        current={current}
        tabs={[
          { id: "journey", label: "Journey", href: base },
          { id: "checks", label: "Checks", href: `${base}/checks`, count: checks },
          ...(started
            ? [
                { id: "report", label: "Report", href: `${base}/report` },
                { id: "contacts", label: "Contacts", href: `${base}/contacts` },
              ]
            : []),
        ]}
      />
      {children}
    </Console>
  );
}

const liveActions = (
  <>
    <Button render={<a href="#infrastructure/messages?journey=trial-onboarding" />}>
      Messages
      <Ico name="arrow" />
    </Button>
    <Button>
      <Ico name="pause" />
      Pause
    </Button>
  </>
);

const LIVE_LINE = "Version 3 live since 11-12 15:10 UTC, 44 in it now";

type Step = {
  id: string;
  kind: string;
  by: Author;
  title: string;
  detail?: string;
  facts?: JourneyFact[];
};

const TRIAL: Record<string, Step> = {
  trigger: {
    id: "trigger",
    kind: "Trigger",
    by: CLAUDE,
    title: "Event trial.started",
    detail: "Topic Tips",
    facts: [{ value: "512", label: "entered" }],
  },
  welcome: {
    id: "welcome",
    kind: "Email",
    by: CLAUDE,
    title: "Welcome to Acme, {first_name}",
    detail: "hello@example.net",
    facts: [
      { value: "512", label: "sent" },
      { value: "62.1%", label: "opened" },
      { value: "22.5%", label: "clicked" },
    ],
  },
  wait1: {
    id: "wait1",
    kind: "Wait",
    by: "Ana Souza",
    title: "2 days",
    facts: [{ value: "14", label: "here now", here: true }],
  },
  campaign: {
    id: "campaign",
    kind: "Condition",
    by: CLAUDE,
    title: "Sent campaign.sent?",
    detail: "Since it entered",
    facts: [{ value: "498", label: "checked" }],
  },
  guide: {
    id: "guide",
    kind: "Email",
    by: CLAUDE,
    title: "Your first campaign in five minutes",
    detail: "hello@example.net",
    facts: [
      { value: "432", label: "sent" },
      { value: "45.6%", label: "opened" },
      { value: "12.7%", label: "clicked" },
    ],
  },
  wait2: {
    id: "wait2",
    kind: "Wait",
    by: CLAUDE,
    title: "4 days",
    facts: [{ value: "30", label: "here now", here: true }],
  },
  week: {
    id: "week",
    kind: "Email",
    by: "Ana Souza",
    title: "What teams send in their first week",
    detail: "hello@example.net",
    facts: [
      { value: "400", label: "sent" },
      { value: "40.3%", label: "opened" },
      { value: "8.8%", label: "clicked" },
    ],
  },
};

function Node({
  step,
  selected,
  onSelect,
}: {
  step: Step;
  selected: string;
  onSelect: (id: string) => void;
}) {
  return (
    <JourneyNode
      kind={step.kind}
      by={step.by}
      title={step.title}
      detail={step.detail}
      facts={step.facts}
      selected={selected === step.id}
      onSelect={() => onSelect(step.id)}
    />
  );
}

function History() {
  return (
    <Timeline
      flush
      items={[
        {
          id: "on3",
          lead: by("Tiago Ferraz"),
          title: "Turned on version 3",
          detail: "Contacts inside stay on version 1",
          time: "11-12 15:10",
        },
        {
          id: "wait",
          lead: by("Ana Souza"),
          title: "Changed the first wait",
          detail: "From 3 days to 2 days",
          time: "11-12 14:40",
        },
        { id: "on1", lead: by("Tiago Ferraz"), title: "Turned it on", time: "10-05 10:00" },
        {
          id: "built",
          lead: by(CLAUDE),
          title: "Built the journey",
          detail: "Claude Code, Ana Souza, 8 steps",
          time: "10-03 11:20",
        },
      ]}
    />
  );
}

function StepPanel({ id }: { id: string }) {
  const [hours, setHours] = useState("48");
  if (id === "wait1") {
    return (
      <Panel label="Step">
        <PanelSection title="Wait 1">
          <PanelRow label="Last changed by" note="11-12 14:40 UTC">
            <span className="af-author">
              {by("Ana Souza")}
              Ana Souza
            </span>
          </PanelRow>
        </PanelSection>
        <PanelSection title="Settings">
          <div className="af-form">
            <Field label="Wait" help="Saves version 4; contacts inside stay on version 3">
              <Input
                mono
                suffix="hours"
                value={hours}
                onChange={(e) => setHours(e.currentTarget.value)}
              />
            </Field>
            <div className="af-row">
              <Button size="sm" disabled={hours === "48"}>
                Save wait
              </Button>
            </div>
          </div>
        </PanelSection>
        <PanelSection title="Since it was turned on">
          <PanelRow label="Reached">{mono("512")}</PanelRow>
          <PanelRow label="Here now">{mono("14")}</PanelRow>
          <PanelRow label="Left here">{mono("0")}</PanelRow>
        </PanelSection>
      </Panel>
    );
  }
  const step = TRIAL[id] ?? TRIAL.welcome;
  if (id === "trigger" || !step) {
    return (
      <Panel label="Journey">
        <PanelSection title="Trigger">
          <PanelRow label="Starts on" note="Event">
            Event trial.started
          </PanelRow>
          <PanelRow label="Topic">Tips</PanelRow>
          <PanelRow label="Goal">{mono("campaign.sent")}</PanelRow>
          <PanelRow label="A week" note="Last 4 weeks">
            {mono("58")}
          </PanelRow>
        </PanelSection>
        <PanelSection title="Who shaped it">
          <History />
        </PanelSection>
      </Panel>
    );
  }
  return (
    <Panel label="Step">
      <PanelSection title={step.kind === "Email" ? "Email" : step.kind}>
        <PanelRow label="Last changed by" note="10-03 11:20 UTC">
          <span className="af-author">
            {by(step.by)}
            {authorName(step.by)}
          </span>
        </PanelRow>
        {step.kind === "Email" ? (
          <>
            <PanelRow label="Subject">{step.title}</PanelRow>
            <PanelRow label="From">{mono("hello@example.net")}</PanelRow>
            <PanelRow label="Content">
              <Button size="sm" render={<a href="#messaging/journeys/trial-onboarding/steps/1" />}>
                Open email
              </Button>
            </PanelRow>
          </>
        ) : (
          <PanelRow label="Asks">{step.title}</PanelRow>
        )}
      </PanelSection>
      <PanelSection title="Since it was turned on">
        {(step.facts ?? []).map((f) => (
          <PanelRow key={String(f.label)} label={f.label}>
            {mono(String(f.value))}
          </PanelRow>
        ))}
      </PanelSection>
    </Panel>
  );
}

export function JourneyScreen({ step = "wait1" }: { step?: string } = {}) {
  const [selected, setSelected] = useState(step);
  const pick = (id: string) => setSelected((now) => (now === id ? "" : id));
  return (
    <Frame
      name="Trial onboarding"
      status="live"
      line={LIVE_LINE}
      current="journey"
      checks={1}
      actions={liveActions}
    >
      <div className="af-split">
        <Journey label="Trial onboarding">
          <Node step={TRIAL.trigger as Step} selected={selected} onSelect={pick} />
          <JourneyEdge />
          <Node step={TRIAL.welcome as Step} selected={selected} onSelect={pick} />
          <JourneyEdge />
          <Node step={TRIAL.wait1 as Step} selected={selected} onSelect={pick} />
          <JourneyEdge />
          <Node step={TRIAL.campaign as Step} selected={selected} onSelect={pick} />
          <JourneyBranch>
            <JourneyPath label="Yes, 66">
              <JourneyExit label="Sent a campaign" count="66" />
            </JourneyPath>
            <JourneyPath label="No, 432">
              <Node step={TRIAL.guide as Step} selected={selected} onSelect={pick} />
              <JourneyEdge />
              <Node step={TRIAL.wait2 as Step} selected={selected} onSelect={pick} />
              <JourneyEdge />
              <Node step={TRIAL.week as Step} selected={selected} onSelect={pick} />
              <JourneyEdge />
              <JourneyExit label="Finished the series" count="400" />
            </JourneyPath>
          </JourneyBranch>
        </Journey>
        <StepPanel id={selected || "trigger"} />
      </div>
    </Frame>
  );
}

const body: CSSProperties = { margin: 0, fontSize: 15, lineHeight: "23px" };

export function JourneyEmailScreen() {
  return (
    <Frame
      name="Trial onboarding"
      status="live"
      line={LIVE_LINE}
      current="journey"
      checks={1}
      actions={liveActions}
    >
      <div className="af-split">
        <TemplateEditor surface="#ffffff" ink="#1f2328">
          <EditorRow by={CLAUDE}>
            <EmailMeta
              subject="Welcome to Acme, {first_name}"
              preview="Your trial is ready. Here is where to start."
              from="Acme <hello@example.net>"
            />
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock style={{ paddingTop: 24 }}>
              <div style={{ font: `700 20px/1 ${HELVETICA}`, letterSpacing: "-0.02em" }}>acme</div>
            </EditorBlock>
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock>
              <h2 style={{ margin: "4px 0 6px", font: `400 26px/32px ${HELVETICA}` }}>
                Welcome to Acme
              </h2>
            </EditorBlock>
          </EditorRow>
          <EditorRow by="Ana Souza">
            <EditorBlock selected>
              <p style={body}>
                Hi {"{first_name}"}, your trial is ready. Import a list and send your first campaign
                today.
              </p>
            </EditorBlock>
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock style={{ paddingBottom: 8 }}>
              <span
                style={{
                  display: "inline-block",
                  padding: "12px 20px",
                  borderRadius: 4,
                  background: "#2451b3",
                  color: "#ffffff",
                  font: `700 15px/1 ${HELVETICA}`,
                }}
              >
                Import a list
              </span>
            </EditorBlock>
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock style={{ paddingTop: 20, paddingBottom: 24 }}>
              <p
                style={{
                  margin: 0,
                  paddingTop: 14,
                  borderTop: "1px solid #e5e7eb",
                  fontSize: 12,
                  lineHeight: "18px",
                  color: "#6b7280",
                }}
              >
                Acme, 100 Example Street. You get this because you subscribed to Tips.{" "}
                <u>Unsubscribe</u> or <u>choose topics</u>.
              </p>
            </EditorBlock>
          </EditorRow>
        </TemplateEditor>
        <Panel label="Email settings">
          <PanelSection title="Email 1">
            <PanelRow label="Subject">Welcome to Acme, {"{first_name}"}</PanelRow>
            <PanelRow label="From">{mono("hello@example.net")}</PanelRow>
            <PanelRow label="Topic">Tips</PanelRow>
            <PanelRow label="Fallback" note="{first_name}">
              None
            </PanelRow>
          </PanelSection>
          <PanelSection title="Since it was turned on">
            <PanelRow label="Sent">{mono("512")}</PanelRow>
            <PanelRow label="Opened">{mono("62.1%")}</PanelRow>
            <PanelRow label="Clicked">{mono("22.5%")}</PanelRow>
          </PanelSection>
          <PanelSection title="Who wrote it">
            <AuthorShare
              parts={[
                { by: CLAUDE, blocks: 4 },
                { by: "Ana Souza", blocks: 1 },
              ]}
            />
          </PanelSection>
        </Panel>
      </div>
    </Frame>
  );
}

const ok = (id: string, title: string, value: string, detail?: ReactNode) => ({
  id,
  status: "ok" as const,
  title,
  value,
  detail,
});

const passedChecks: CheckGroup[] = [
  {
    id: "trigger",
    title: "Trigger",
    checks: [
      ok("topic", "Emails belong to Offers", "1"),
      ok("contacts", "Contacts match the trigger", "11 a week"),
    ],
  },
  {
    id: "paths",
    title: "Paths",
    checks: [ok("loop", "No loop", "0"), ok("spacing", "A wait between every two emails", "1")],
  },
  {
    id: "content",
    title: "Content",
    checks: [ok("subjects", "Every email has a subject that fits", "2 of 2")],
  },
  {
    id: "law",
    title: "Law",
    checks: [
      ok(
        "unsubscribe",
        "Unsubscribe link in every email",
        "2 of 2",
        <>Footer link and {mono("List-Unsubscribe-Post")}, for Offers only.</>,
      ),
      ok("address", "Postal address in every footer", "2 of 2"),
    ],
  },
  {
    id: "deliverability",
    title: "Deliverability",
    checks: [
      ok("from", "example.net is verified", "verified", mono("hello@example.net")),
      ok("suppressed", "Suppressed contacts never enter", "178"),
      ok("spf", "SPF includes the instance", "pass", mono("include:_spf.mail.example.com")),
    ],
  },
];

function winBackChecks(fixed: boolean, onFix: () => void): CheckGroup[] {
  const fallback = {
    id: "merge",
    status: "warn" as const,
    title: "{first_name} has no fallback in 1 email",
    detail: 'A contact without a name would read "Hi ,". Set a fallback such as "there".',
    value: "1",
    action: <Button size="sm">Set fallback</Button>,
  };
  const exit = {
    id: "exit",
    status: "fail" as const,
    title: 'The No path of "Opened email 1?" has no exit',
    detail: "Contacts on it would wait in the journey for ever.",
    value: "0",
    action: (
      <Button size="sm" onClick={onFix}>
        Add an exit
      </Button>
    ),
  };
  return [
    { id: "improve", title: "To improve", checks: fixed ? [fallback] : [exit, fallback] },
    ...passedChecks.map((g) =>
      g.id === "paths" && fixed
        ? { ...g, checks: [ok("exits", "Every path ends in an exit", "0"), ...g.checks] }
        : g,
    ),
  ];
}

export function JourneyChecksScreen({ fixed = false }: { fixed?: boolean } = {}) {
  const [done, setDone] = useState(fixed);
  const [confirming, setConfirming] = useState(fixed);
  const turnOn = (
    <Button
      variant="primary"
      disabled={!done}
      focusableWhenDisabled
      onClick={() => setConfirming(true)}
    >
      <Ico name="zap" />
      Turn on
    </Button>
  );
  return (
    <Frame
      name="Win back"
      status="review"
      line={`Version ${done ? 3 : 2}, Event subscription.canceled`}
      current="checks"
      checks={done ? 1 : 2}
      actions={
        <>
          <Button>Request changes</Button>
          {done ? (
            turnOn
          ) : (
            <Tooltip content="A failed check blocks turning it on." describe>
              {turnOn}
            </Tooltip>
          )}
        </>
      }
    >
      <div className="af-split">
        <Checklist
          label="Checks"
          groups={winBackChecks(done, () => setDone(true))}
          meta={`Version ${done ? 3 : 2}, checked 11-30 ${done ? "14:37" : "13:58"} UTC`}
          action={
            <Button size="sm">
              <Ico name="refresh" />
              Run again
            </Button>
          }
        />
        <Panel label="Review and turn on">
          <PanelSection title="Review">
            <PanelRow
              label={
                <span className="af-author">
                  <Avatar kind="person" name="Tiago Ferraz" />
                  <b>Tiago Ferraz</b> reviewer
                </span>
              }
            >
              <Status status="info">Waiting</Status>
            </PanelRow>
            <PanelRow
              label={
                <span className="af-author">
                  <Avatar kind="person" name="Ana Souza" />
                  <b>Ana Souza</b> asked, 14:02
                </span>
              }
            />
            <PanelRow
              label={
                <span className="af-author">
                  <AuthorAvatar by={CURSOR} />
                  Built by Cursor, Tiago Ferraz
                </span>
              }
            />
          </PanelSection>
          <PanelSection title="Who enters">
            <PanelRow label="When it turns on">
              <b className="af-mono">0</b>
            </PanelRow>
            <PanelRow label="From then on, a week" note="As in the last 4 weeks">
              {mono("11")}
            </PanelRow>
          </PanelSection>
          <PanelSection title="Summary">
            <PanelRow label="Trigger">Event subscription.canceled</PanelRow>
            <PanelRow label="Topic">Offers</PanelRow>
            <PanelRow label="Emails">{mono("2")}</PanelRow>
          </PanelSection>
          <PanelSection title="Who wrote them">
            <AuthorShare parts={[{ by: CURSOR, blocks: 8 }]} />
          </PanelSection>
        </Panel>
      </div>
      <Dialog.Root open={confirming} onOpenChange={setConfirming}>
        <Dialog.Popup>
          <Dialog.Body className="af-form">
            <Dialog.Title>Turn on Win back?</Dialog.Title>
            <Dialog.Description>
              Contacts get its emails from the moment it is on.
            </Dialog.Description>
            <KeyValue
              wide
              items={[
                { label: "Enter now", value: "0", mono: true },
                { label: "Then, a week", value: "11", mono: true },
                { label: "Emails", value: "2", mono: true },
              ]}
            />
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
            <Button variant="primary" onClick={() => setConfirming(false)}>
              Turn on
            </Button>
          </Dialog.Footer>
        </Dialog.Popup>
      </Dialog.Root>
    </Frame>
  );
}

const ENTRY: BarSeries[] = [{ id: "entered", label: "Entered", tone: "neutral" }];
const ENTRIES = [3, 3, 7, 7, 10, 14, 6, 8, 7, 12, 9, 5, 8, 4];

type StepRow = {
  id: string;
  title: string;
  label: string;
  reached: string;
  here: string;
  opened?: string;
  clicked?: string;
  left: string;
};

const STEP_ROWS: StepRow[] = [
  {
    id: "1",
    title: "Welcome to Acme, {first_name}",
    label: "Email 1",
    reached: "512",
    here: "0",
    opened: "62.1%",
    clicked: "22.5%",
    left: "0",
  },
  { id: "2", title: "2 days", label: "Wait 1", reached: "512", here: "14", left: "0" },
  {
    id: "3",
    title: "Sent campaign.sent?",
    label: "Condition 1",
    reached: "498",
    here: "0",
    left: "0",
  },
  { id: "4", title: "Sent a campaign", label: "Exit 1", reached: "66", here: "0", left: "66 done" },
  {
    id: "5",
    title: "Your first campaign in five minutes",
    label: "Email 2",
    reached: "432",
    here: "0",
    opened: "45.6%",
    clicked: "12.7%",
    left: "0",
  },
  { id: "6", title: "4 days", label: "Wait 2", reached: "432", here: "30", left: "2" },
  {
    id: "7",
    title: "What teams send in their first week",
    label: "Email 3",
    reached: "400",
    here: "0",
    opened: "40.3%",
    clicked: "8.8%",
    left: "0",
  },
  {
    id: "8",
    title: "Finished the series",
    label: "Exit 2",
    reached: "400",
    here: "0",
    left: "400 done",
  },
];

const num = (id: keyof StepRow, header: string, width: number): Column<StepRow> => ({
  id,
  header,
  width,
  align: "end",
  mono: true,
  cell: (r) => r[id] ?? "-",
});

type Where = { id: string; where: string; why: string; count: string };

const WHERE: Where[] = [
  { id: "1", where: "2 days", why: "Here now", count: "14" },
  { id: "2", where: "Sent a campaign", why: "Completed", count: "66" },
  { id: "3", where: "4 days", why: "Here now", count: "30" },
  { id: "4", where: "4 days", why: "Left here", count: "2" },
  { id: "5", where: "Finished the series", why: "Completed", count: "400" },
];

export function JourneyReportScreen() {
  return (
    <Frame
      name="Trial onboarding"
      status="live"
      line={LIVE_LINE}
      current="report"
      checks={1}
      actions={liveActions}
    >
      <Metrics>
        <Metric label="Entered" value="512" detail="30.7% converted, campaign.sent" />
        <Metric label="In progress" value="44" detail="Waiting at a step" />
        <Metric label="Completed" value="466" detail="91.0% reached an exit" />
        <Metric label="Left early" value="2" detail="Unsubscribed or suppressed" />
      </Metrics>
      <div className="af-columns af-columns--lead">
        <Card title="Entered by day, last 14 days" aside={<Legend series={ENTRY} />}>
          <BarChart
            label="Contacts that entered the journey each day of the last 14"
            series={ENTRY}
            data={ENTRIES.map((n, i) => {
              const day = `11-${String(17 + i).padStart(2, "0")}`;
              return { label: day, title: `2026-${day}`, values: [n] };
            })}
            every={3}
          />
        </Card>
        <Card title="Where they are">
          <DataTable
            bare
            label="Where they are"
            columns={[
              { id: "where", header: "Step", cell: (w) => w.where, detail: (w) => w.why },
              {
                id: "count",
                header: "Contacts",
                width: 96,
                align: "end",
                mono: true,
                cell: (w) => w.count,
              },
            ]}
            rows={WHERE}
            rowKey={(w) => w.id}
          />
        </Card>
      </div>
      <Card title="Steps">
        <DataTable
          bare
          label="Steps"
          columns={[
            { id: "title", header: "Step", cell: (r) => r.title, detail: (r) => r.label },
            num("reached", "Reached", 96),
            num("here", "Here now", 96),
            num("opened", "Opened", 90),
            num("clicked", "Clicked", 90),
            num("left", "Left here", 96),
          ]}
          rows={STEP_ROWS}
          rowKey={(r) => r.id}
          rowHref={(r) => `#messaging/journeys/trial-onboarding?step=${r.id}`}
        />
      </Card>
    </Frame>
  );
}
