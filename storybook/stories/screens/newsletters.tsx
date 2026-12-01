import { STARTERS as EMAIL_STARTERS, type StarterId as Starter } from "@afluem/email";
import {
  AuthorAvatar,
  AuthorShare,
  Avatar,
  BarChart,
  type BarSeries,
  Button,
  Card,
  Checkbox,
  type CheckGroup,
  Checklist,
  CodeBlock,
  type Column,
  DataTable,
  Dialog,
  EditorBlock,
  EditorRow,
  EmailMeta,
  Field,
  FilterChip,
  Input,
  Legend,
  Menu,
  Metric,
  Metrics,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  RadioGroup,
  Segmented,
  Status,
  type StatusKind,
  Tabs,
  TemplateEditor,
  type TemplateOption,
  TemplatePicker,
  Toolbar,
  useShortcut,
} from "@afluem/react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { CLAUDE } from "./agents.tsx";
import { Console, Ico } from "./console.tsx";
import { footer, Search } from "./lists.tsx";

const HELVETICA = "Helvetica, Arial, sans-serif";
const dash = <span className="af-muted">-</span>;
const mono = (text: string) => <span className="af-mono">{text}</span>;

const person = (name: string, note: ReactNode) => (
  <span className="af-author">
    <Avatar kind="person" name={name} />
    <b>{name}</b> {note}
  </span>
);

/** The templates every workspace starts with, in the order New shows them. */
export const STARTERS: TemplateOption<Starter>[] = EMAIL_STARTERS.map((starter) => ({
  value: starter.id,
  label: starter.label,
  hint: starter.hint,
  blocks: starter.blocks.map((block) => block.kind),
}));

type Newsletter = {
  id: string;
  subject: string;
  by: string;
  status: StatusKind;
  word: string;
  topic: string;
  people: string;
  when?: string;
  until?: string;
  delivered?: string;
  opened?: string;
  clicked?: string;
};

const NEWSLETTERS: Newsletter[] = [
  {
    id: "november-product-update",
    subject: "November product update",
    by: "Claude Code, Ana Souza; Ana Souza edited",
    status: "info",
    word: "In review",
    topic: "Product updates",
    people: "12,140",
  },
  {
    id: "annual-offer",
    subject: "30% off annual plans until Dec 5",
    by: "Ana Souza",
    status: "info",
    word: "Scheduled",
    topic: "Offers",
    people: "10,029",
    when: "12-01 22:00",
    until: "to 12-02 17:00",
  },
  {
    id: "december-roadmap",
    subject: "December roadmap",
    by: "Tiago Ferraz",
    status: "unknown",
    word: "Draft",
    topic: "Product updates",
    people: "12,140",
  },
  {
    id: "october-product-update",
    subject: "October product update",
    by: "Claude Code, Ana Souza; Tiago Ferraz approved",
    status: "ok",
    word: "Sent",
    topic: "Product updates",
    people: "12,411",
    when: "11-03 09:00",
    delivered: "99.7%",
    opened: "48.3%",
    clicked: "7.0%",
  },
  {
    id: "first-week",
    subject: "What teams send in their first week",
    by: "Ana Souza",
    status: "ok",
    word: "Sent",
    topic: "Tips",
    people: "7,664",
    when: "10-27 14:00",
    delivered: "99.6%",
    opened: "41.6%",
    clicked: "5.7%",
  },
  {
    id: "q3-changelog",
    subject: "Q3 changelog",
    by: "Claude Code, Ana Souza; Ana Souza approved",
    status: "ok",
    word: "Sent",
    topic: "Product updates",
    people: "12,503",
    when: "10-06 09:00",
    delivered: "99.7%",
    opened: "46.8%",
    clicked: "7.9%",
  },
];

const NEWSLETTER_COLUMNS: Column<Newsletter>[] = [
  {
    id: "subject",
    header: "Newsletter",
    cell: (n) => n.subject,
    detail: (n) => n.by,
  },
  {
    id: "status",
    header: "Status",
    width: 130,
    cell: (n) => <Status status={n.status}>{n.word}</Status>,
  },
  {
    id: "to",
    header: "To",
    width: 170,
    cell: (n) => n.topic,
    detail: (n) => <span className="af-mono">{n.people} people</span>,
  },
  {
    id: "when",
    header: "When, UTC",
    width: 140,
    align: "end",
    mono: true,
    cell: (n) => n.when ?? dash,
    detail: (n) => n.until,
  },
  {
    id: "delivered",
    header: "Delivered",
    width: 96,
    align: "end",
    mono: true,
    cell: (n) => n.delivered ?? dash,
  },
  {
    id: "opened",
    header: "Opened",
    width: 84,
    align: "end",
    mono: true,
    cell: (n) => n.opened ?? dash,
  },
  {
    id: "clicked",
    header: "Clicked",
    width: 80,
    align: "end",
    mono: true,
    cell: (n) => n.clicked ?? dash,
  },
];

const rowHref = (n: Newsletter) =>
  n.status === "ok"
    ? `#messaging/newsletters/${n.id}/report`
    : n.word === "In review"
      ? `#messaging/newsletters/${n.id}/checks`
      : `#messaging/newsletters/${n.id}/content`;

type Kind = "newsletter" | "journey" | "template";

const PROMPTS: Record<Kind, string> = {
  newsletter:
    "In Afluem, draft the December\nproduct update to Product updates\nfrom the changelog since Dec 1.\nRun its checks, fix what fails,\nthen ask for review.",
  journey:
    "In Afluem, build a journey for\ntrial.started on Tips: a welcome\nemail, then a tip two days later\nfor those who have not sent a\ncampaign. Run its checks, then ask\nfor review.",
  template:
    "In Afluem, make a template from\nour last three product updates:\nlogo, heading, three changes,\nfooter. Run its checks, then ask\nfor review.",
};

function NewDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [kind, setKind] = useState<Kind>("newsletter");
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Popup wide>
        <Dialog.Body className="af-form">
          <Dialog.Title>New</Dialog.Title>
          <RadioGroup
            label="What to make"
            value={kind}
            onValueChange={setKind}
            options={[
              {
                value: "newsletter",
                label: "Newsletter",
                hint: "One email to a topic, now or at a set time",
              },
              {
                value: "journey",
                label: "Journey",
                hint: "Emails that follow an event, with waits and conditions",
              },
              {
                value: "template",
                label: "Template",
                hint: "A layout and its blocks, reused by both",
              },
            ]}
          />
          <CodeBlock title="Prompt for your agent" code={PROMPTS[kind]} />
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button>Cancel</Button>} />
          <Button variant="primary" render={<a href="#messaging/newsletters/new" />}>
            {kind === "newsletter"
              ? "Choose a template"
              : kind === "journey"
                ? "Create journey"
                : "Create template"}
          </Button>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

export function NewslettersScreen({ creating = false }: { creating?: boolean } = {}) {
  const [open, setOpen] = useState(creating);
  useShortcut({ keys: "c", description: "New", group: "Messaging", run: () => setOpen(true) });
  return (
    <Console view="messaging" page="newsletters">
      <PageHeader
        crumbs="Messaging"
        title="Newsletters"
        count={14}
        actions={
          <Button variant="primary" onClick={() => setOpen(true)}>
            <Ico name="plus" />
            New
          </Button>
        }
      />
      <Metrics>
        <Metric label="Sent, 30 days" value="33,509" detail="4 newsletters, 550 unsubscribed" />
        <Metric label="Delivered" value="99.7" unit="%" detail="+0.1 pt" />
        <Metric label="Opened" value="43.2" unit="%" detail="-1.6 pt" />
        <Metric label="Clicked" value="6.7" unit="%" detail="-0.4 pt" />
      </Metrics>
      <Tabs
        label="Newsletters"
        current="all"
        tabs={[
          { id: "all", label: "All", href: "#messaging/newsletters", count: 14 },
          { id: "draft", label: "Drafts", href: "#messaging/newsletters?status=draft", count: 3 },
          {
            id: "review",
            label: "In review",
            href: "#messaging/newsletters?status=review",
            count: 1,
          },
          {
            id: "scheduled",
            label: "Scheduled",
            href: "#messaging/newsletters?status=scheduled",
            count: 1,
          },
          { id: "sent", label: "Sent", href: "#messaging/newsletters?status=sent", count: 9 },
        ]}
      />
      <DataTable
        label="Newsletters"
        columns={NEWSLETTER_COLUMNS}
        rows={NEWSLETTERS}
        rowKey={(n) => n.id}
        rowHref={rowHref}
        rowNavigation
      />
      <NewDialog open={open} onOpenChange={setOpen} />
    </Console>
  );
}

const BLOCKS: Record<Starter, string[]> = {
  "product-update": [
    "Logo",
    'Heading and intro, {first_name} falls back to "there"',
    "A change, three times: a linked title, then its text",
    "Footer: address, unsubscribe, choose topics",
  ],
  announcement: ["Logo bar", "Image", "Heading and text", "Button", "Footer"],
  digest: ["Logo", "Heading", "Posts in two columns", "Footer"],
  offer: ["Logo", "Offer and its end date", "Image", "Button with the code", "Footer"],
  "event-invite": ["Logo", "Date and place", "Text", "Image", "Add to calendar", "Footer"],
  letter: ["Text from a person, signed", "Footer"],
  welcome: ["Logo", "Heading", "Text", "Image", "Button", "Footer"],
  changelog: ["Logo", "Entries, each with its date", "Footer"],
  blank: ["Logo", "Footer"],
};

export function TemplatePickScreen() {
  const [chosen, setChosen] = useState<Starter>("product-update");
  const starter = STARTERS.find((s) => s.value === chosen) ?? STARTERS[0];
  return (
    <Console view="messaging" page="newsletters">
      <PageHeader
        crumbs="Newsletters / New"
        title="Start from a template"
        actions={
          <>
            <Button render={<a href="#messaging/newsletters" />}>Cancel</Button>
            <Button
              variant="primary"
              render={<a href="#messaging/newsletters/november-product-update/content" />}
            >
              Use {starter?.label}
            </Button>
          </>
        }
      />
      <Tabs
        label="Templates"
        current="ready"
        tabs={[
          { id: "ready", label: "Ready to use", href: "#messaging/newsletters/new", count: 8 },
          { id: "yours", label: "Yours", href: "#messaging/newsletters/new?from=yours", count: 3 },
        ]}
      />
      <div className="af-split">
        <TemplatePicker
          label="Template"
          value={chosen}
          onValueChange={setChosen}
          options={STARTERS}
        />
        <Panel label={String(starter?.label)}>
          <PanelSection title="Blocks">
            {BLOCKS[chosen].map((block) => (
              <PanelRow key={block} label={block} />
            ))}
          </PanelSection>
          <PanelSection title="Brand">
            <PanelRow label="Logo, colors, font">
              <a href="#settings/brand">Acme</a>
            </PanelRow>
            <PanelRow label="From">{mono("news@example.net")}</PanelRow>
          </PanelSection>
          <PanelSection title="Checks it passes as is">
            <PanelRow
              label="Plain text, no SVG, under 102 KB, footer"
              note="The rest depend on what you write and who gets it."
            >
              <span className="af-ok">8 of 22</span>
            </PanelRow>
          </PanelSection>
          <PanelSection title="Fill it with your agent">
            <CodeBlock
              title="Prompt"
              code={`In Afluem, draft the December\nproduct update on the template\n${starter?.label}, from the changelog\nsince Dec 1. Run its checks, fix\nwhat fails, then ask for review.`}
            />
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}

function Frame({
  current,
  description,
  actions,
  children,
}: {
  current: "content" | "checks" | "report" | "recipients";
  description: ReactNode;
  actions: ReactNode;
  children: ReactNode;
}) {
  const sent = current === "report" || current === "recipients";
  const id = sent ? "october-product-update" : "november-product-update";
  const base = `#messaging/newsletters/${id}`;
  return (
    <Console view="messaging" page="newsletters">
      <PageHeader
        crumbs="Newsletters"
        title={sent ? "October product update" : "November product update"}
        description={description}
        actions={actions}
      />
      <Tabs
        label="Newsletter"
        current={current}
        tabs={
          sent
            ? [
                { id: "report", label: "Report", href: `${base}/report` },
                { id: "links", label: "Links", href: `${base}/links`, count: 4 },
                { id: "recipients", label: "Recipients", href: `${base}/recipients` },
                { id: "content", label: "Content", href: `${base}/content` },
              ]
            : [
                { id: "content", label: "Content", href: `${base}/content` },
                { id: "checks", label: "Checks", href: `${base}/checks`, count: 2 },
                { id: "preview", label: "Preview", href: `${base}/preview` },
                { id: "plain", label: "Plain text", href: `${base}/plain` },
                { id: "html", label: "HTML", href: `${base}/html` },
              ]
        }
      />
      {children}
    </Console>
  );
}

const body: CSSProperties = { margin: 0, fontSize: 15, lineHeight: "23px" };

function Change({ title, text }: { title: string; text: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 16 }}>
      <div style={{ height: 72, borderRadius: 6, background: "#eef1f6" }} />
      <p style={body}>
        <b>{title}</b> {text}
      </p>
    </div>
  );
}

export function NewsletterContentScreen() {
  return (
    <Frame
      current="content"
      description={
        <>
          Saved 14:41. <Status status="unknown">Draft</Status>
        </>
      }
      actions={
        <>
          <Button>Send test</Button>
          <Button
            variant="primary"
            render={<a href="#messaging/newsletters/november-product-update/checks" />}
          >
            Review
          </Button>
        </>
      }
    >
      <div className="af-split">
        <TemplateEditor surface="#ffffff" ink="#1f2328">
          <EditorRow by="Ana Souza">
            <EmailMeta
              subject="What changed in November, {first_name}"
              preview="Three changes, and a faster way to import a list."
              from="Acme <news@example.net>"
            />
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock style={{ paddingTop: 24 }}>
              <div style={{ font: `700 20px/1 ${HELVETICA}`, letterSpacing: "-0.02em" }}>acme</div>
            </EditorBlock>
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock>
              <h2 style={{ margin: "4px 0 6px", font: `700 24px/30px ${HELVETICA}` }}>
                What changed in November
              </h2>
              <p style={body}>
                Hi {"{first_name}"}, three things shipped this month. Each is live on your account
                now.
              </p>
            </EditorBlock>
          </EditorRow>
          <EditorRow by="Ana Souza">
            <EditorBlock selected>
              <Change
                title="Import a list in a minute."
                text="Drop a CSV and we match the columns; duplicates and invalid addresses stay out."
              />
            </EditorBlock>
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock>
              <Change
                title="Topics people choose."
                text="Each newsletter goes to a topic, and people pick the topics they want."
              />
            </EditorBlock>
          </EditorRow>
          <EditorRow by={CLAUDE}>
            <EditorBlock>
              <Change
                title="Reports by inbox."
                text="See how Gmail, Outlook and iCloud treated each send."
              />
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
                Acme, 100 Example Street. You get this because you chose Product updates.{" "}
                <u>Unsubscribe</u> or <u>choose topics</u>.
              </p>
            </EditorBlock>
          </EditorRow>
        </TemplateEditor>
        <Panel label="Newsletter">
          <PanelSection title="To">
            <PanelRow label="Subscribed" note="Product updates">
              <a href="#messaging/contacts?topic=Product+updates">{mono("15,541")}</a>
            </PanelRow>
            <PanelRow label="Suppressed, left out">
              <a href="#messaging/contacts?topic=Product+updates&status=suppressed">
                {mono("214")}
              </a>
            </PanelRow>
            <PanelRow label="Outside the segment" note="Active in 90 days">
              {mono("3,187")}
            </PanelRow>
            <PanelRow label={<b className="af-strong">Gets it</b>}>
              <b className="af-mono">12,140</b>
            </PanelRow>
          </PanelSection>
          <PanelSection title="From">
            <PanelRow label={mono("news@example.net")}>
              <Status status="ok">Verified</Status>
            </PanelRow>
          </PanelSection>
          <PanelSection title="Template">
            <PanelRow label="Product update">
              <Button size="sm" render={<a href="#messaging/newsletters/new" />}>
                Change
              </Button>
            </PanelRow>
          </PanelSection>
          <PanelSection title="Who wrote it">
            <AuthorShare
              parts={[
                { by: CLAUDE, blocks: 5 },
                { by: "Ana Souza", blocks: 2 },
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

/** The checks of a newsletter: what to improve first, then what passed, by group. */
export const NEWSLETTER_CHECKS: CheckGroup[] = [
  {
    id: "improve",
    title: "To improve",
    checks: [
      {
        id: "subdomain",
        status: "warn",
        title: "Send from a subdomain",
        detail: (
          <>
            {mono("news@example.net")} sends from the root domain. A subdomain such as{" "}
            {mono("news.example.net")} keeps newsletter complaints off the domain people sign in and
            get receipts from.
          </>
        ),
        value: "root",
        action: <Button size="sm">Add news.example.net</Button>,
      },
      {
        id: "fallback",
        status: "warn",
        title: "{first_name} is empty for 947 people",
        detail: 'They would read "Hi , three things shipped". Set a fallback such as "there".',
        value: "947",
        action: <Button size="sm">Set fallback</Button>,
      },
    ],
  },
  {
    id: "content",
    title: "Content",
    checks: [
      ok("subject", "Subject fits the inbox", "38", "Shown whole on phones."),
      ok("preview", "Preview text set", "47"),
      ok("plain", "Plain-text version included", "1,204 chars", "Generated from the HTML."),
      ok(
        "reply",
        "Replies reach a person",
        "no-reply: 0",
        <>From and Reply-To are {mono("news@example.net")}, not a no-reply address.</>,
      ),
      ok("test", "Test sent", "1", "To ana@example.com, 14:42."),
    ],
  },
  {
    id: "links",
    title: "Links and images",
    checks: [
      ok("resolve", "4 links resolve", "200", "Each returned 200 in under 400 ms."),
      ok("match", "Links match the sending domain", "4 of 4"),
      ok(
        "click",
        "Click tracking on your subdomain",
        "CNAME",
        <>{mono("click.example.net")}, not a shared tracking domain.</>,
      ),
      ok("open", "Open tracking on your subdomain", "CNAME", mono("click.example.net")),
      ok("images", "Images hosted on the sending domain", "1 of 1"),
      ok("svg", "No SVG images", "0", "Gmail and Outlook do not show them."),
      ok(
        "youtube",
        "Full YouTube URLs",
        "0",
        <>No {mono("youtu.be")} short links, which filters read as redirects.</>,
      ),
    ],
  },
  {
    id: "law",
    title: "Law",
    checks: [
      ok(
        "unsubscribe",
        "One-click unsubscribe",
        "RFC 8058",
        <>Footer link and {mono("List-Unsubscribe-Post")}, for Product updates only.</>,
      ),
      ok("address", "Postal address in the footer", "1"),
    ],
  },
  {
    id: "deliverability",
    title: "Deliverability",
    checks: [
      ok("dkim", "From domain aligns with DKIM", "aligned", mono("d=example.net")),
      ok("spf", "SPF includes the instance", "pass", mono("include:_spf.mail.example.com")),
      ok("dmarc", "DMARC record is valid", "p=quarantine", mono("_dmarc.example.net")),
      ok("size", "Body is small", "41 KB", "Gmail clips messages over 102 KB."),
      ok("suppressed", "Suppressed addresses left out", "214"),
      ok(
        "steps",
        "New contacts go out in steps",
        "2 steps",
        "1,204 added since the last issue: 1,000 first, then the rest an hour later.",
      ),
    ],
  },
];

const LOCAL = {
  first: "12-01 22:00",
  firstZone: "Australia/Sydney",
  last: "12-02 17:00",
  lastZone: "America/Los_Angeles",
  zoneless: "1,367",
};

function LocalSends() {
  return (
    <>
      <PanelRow label="First send" note={LOCAL.firstZone}>
        {mono(`${LOCAL.first} UTC`)}
      </PanelRow>
      <PanelRow label="Last send" note={LOCAL.lastZone}>
        {mono(`${LOCAL.last} UTC`)}
      </PanelRow>
      <PanelRow label="No time zone" note="At 09:00 UTC">
        {mono(LOCAL.zoneless)}
      </PanelRow>
    </>
  );
}

export function NewsletterChecksScreen({ scheduled = false }: { scheduled?: boolean } = {}) {
  const [when, setWhen] = useState("schedule");
  const [local, setLocal] = useState(false);
  const zoned = when === "schedule" && local;
  return (
    <Frame
      current="checks"
      description={
        scheduled ? (
          <>
            12-02 09:00 in each person's time zone, 12,140 people.{" "}
            <Status status="info">Scheduled</Status>
          </>
        ) : (
          <>
            12,140 people, Product updates. <Status status="info">In review</Status>
          </>
        )
      }
      actions={
        scheduled ? null : (
          <>
            <Button>Request changes</Button>
            <Button variant="primary">
              <Ico name="check" />
              {when === "now" ? "Approve and send" : "Approve and schedule"}
            </Button>
          </>
        )
      }
    >
      <div className="af-split">
        <Checklist
          label="Checks"
          groups={NEWSLETTER_CHECKS}
          meta="Version 2, checked 14:44 UTC"
          action={
            <Button size="sm">
              <Ico name="refresh" />
              Run again
            </Button>
          }
        />
        <Panel label="Approval and sending">
          <PanelSection title="Approval">
            <PanelRow label={person("Tiago Ferraz", "reviewer")}>
              {scheduled ? (
                <Status status="ok">Approved</Status>
              ) : (
                <Status status="info">Waiting</Status>
              )}
            </PanelRow>
            <PanelRow label={person("Ana Souza", "requested, 14:44")} />
            <PanelRow
              label={
                <span className="af-author">
                  <AuthorAvatar by={CLAUDE} />
                  Claude Code, Ana Souza drafted it
                </span>
              }
            />
          </PanelSection>
          <PanelSection title="When">
            {scheduled ? (
              <>
                <PanelRow label="Each person's time zone">{mono("12-02 09:00")}</PanelRow>
                <LocalSends />
              </>
            ) : (
              <div className="af-form">
                <Segmented
                  label="When"
                  value={when}
                  onValueChange={setWhen}
                  options={[
                    { value: "now", label: "Send now" },
                    { value: "schedule", label: "Schedule" },
                  ]}
                />
                {when === "schedule" ? (
                  <>
                    <Field label={local ? "Date and time, local" : "Date and time, UTC"}>
                      <Input mono defaultValue="2026-12-02 09:00" />
                    </Field>
                    <Checkbox
                      label="In each person's time zone"
                      checked={local}
                      onChange={(event) => setLocal(event.currentTarget.checked)}
                    />
                  </>
                ) : null}
              </div>
            )}
          </PanelSection>
          <PanelSection title="Summary">
            <PanelRow label="Gets it">
              <b className="af-mono">12,140</b>
            </PanelRow>
            {zoned ? <LocalSends /> : null}
            <PanelRow label="Topic">Product updates</PanelRow>
            <PanelRow label="From">{mono("news@example.net")}</PanelRow>
            <PanelRow label="IP pool">{mono("bulk")}</PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </Frame>
  );
}

const OPEN_SERIES: BarSeries[] = [
  { id: "opened", label: "Opened, no click", tone: "neutral" },
  { id: "clicked", label: "Opened and clicked", tone: "airmail" },
];

const OPENS: [number, number][] = [
  [719, 88],
  [750, 112],
  [522, 86],
  [338, 52],
  [253, 46],
  [243, 39],
  [231, 32],
  [259, 43],
  [214, 34],
  [171, 20],
  [145, 18],
  [102, 16],
  [104, 16],
  [89, 15],
  [74, 5],
  [58, 13],
  [78, 8],
  [91, 13],
  [123, 17],
  [139, 17],
  [99, 14],
  [91, 14],
  [75, 13],
  [49, 8],
];

type Inbox = {
  provider: string;
  sent: string;
  delivered: string;
  opened: string;
  clicked: string;
  spam: string;
};

const INBOXES: Inbox[] = [
  {
    provider: "Gmail",
    sent: "5,628",
    delivered: "99.8%",
    opened: "51.9%",
    clicked: "8.0%",
    spam: "0.00%",
  },
  {
    provider: "Outlook.com",
    sent: "1,687",
    delivered: "99.7%",
    opened: "42.6%",
    clicked: "5.0%",
    spam: "0.00%",
  },
  {
    provider: "Yahoo",
    sent: "1,550",
    delivered: "99.6%",
    opened: "43.8%",
    clicked: "6.4%",
    spam: "0.00%",
  },
  {
    provider: "Microsoft 365",
    sent: "1,397",
    delivered: "99.6%",
    opened: "44.7%",
    clicked: "8.2%",
    spam: "0.00%",
  },
  {
    provider: "Other",
    sent: "1,143",
    delivered: "99.4%",
    opened: "39.9%",
    clicked: "5.6%",
    spam: "0.00%",
  },
  {
    provider: "Apple iCloud",
    sent: "1,006",
    delivered: "99.7%",
    opened: "59.7%",
    clicked: "6.2%",
    spam: "0.00%",
  },
];

const num = (id: keyof Inbox, header: string, width: number): Column<Inbox> => ({
  id,
  header,
  width,
  align: "end",
  mono: true,
  cell: (row) => row[id],
});

const INBOX_COLUMNS: Column<Inbox>[] = [
  { id: "provider", header: "Provider", cell: (row) => row.provider },
  num("sent", "Sent", 96),
  num("delivered", "Delivered", 104),
  num("opened", "Opened", 96),
  num("clicked", "Clicked", 90),
  num("spam", "Marked spam", 120),
];

type Link = { url: string; clicks: string };

const LINKS: Link[] = [
  { url: "example.net/changelog", clicks: "479" },
  { url: "example.net/import", clicks: "235" },
  { url: "example.net/pricing", clicks: "116" },
  { url: "example.net/docs/topics", clicks: "40" },
];

export function NewsletterReportScreen() {
  return (
    <Frame
      current="report"
      description={
        <>
          Sent 11-03 09:00 UTC to 12,411 people, Product updates. <Status status="ok">Sent</Status>
        </>
      }
      actions={
        <>
          <Button>Duplicate</Button>
          <Button render={<a href="#infrastructure/messages?newsletter=october-product-update" />}>
            Messages
            <Ico name="arrow" />
          </Button>
        </>
      }
    >
      <Metrics>
        <Metric label="Delivered" value="99.7" unit="%" detail="12,372 of 12,411, 39 bounced" />
        <Metric label="Opened" value="48.3" unit="%" detail="+3.5 pt vs last 10" tone="ok" />
        <Metric label="Clicked" value="7.0" unit="%" detail="-0.1 pt vs last 10" />
        <Metric label="Unsubscribed" value="0.91" unit="%" detail="113, from this topic" />
      </Metrics>
      <div className="af-columns af-columns--lead">
        <Card title="Opens by hour, first 24 hours" aside={<Legend series={OPEN_SERIES} />}>
          <BarChart
            label="People who opened in the first 24 hours, by the hour of their first open, split by whether they clicked"
            series={OPEN_SERIES}
            data={OPENS.map(([opened, clicked], i) => {
              const hour = `${String((9 + i) % 24).padStart(2, "0")}:00`;
              return {
                label: hour,
                title: `Nov ${i < 15 ? 3 : 4}, ${hour}`,
                values: [opened - clicked, clicked],
              };
            })}
            every={6}
          />
        </Card>
        <Card title="Links">
          <DataTable
            bare
            label="Links"
            columns={[
              { id: "url", header: "Link", mono: true, cell: (l) => l.url },
              {
                id: "clicks",
                header: "Clicks",
                width: 72,
                align: "end",
                mono: true,
                cell: (l) => l.clicks,
              },
            ]}
            rows={LINKS}
            rowKey={(l) => l.url}
          />
        </Card>
      </div>
      <Card title="Inboxes" aside={<p>Where it went</p>}>
        <DataTable
          bare
          label="Inboxes"
          columns={INBOX_COLUMNS}
          rows={INBOXES}
          rowKey={(row) => row.provider}
        />
      </Card>
    </Frame>
  );
}

type Outcome = "delivered" | "opened" | "clicked" | "returned" | "complained" | "unsubscribed";

const OUTCOMES: { id: Outcome; word: string; status: StatusKind; count: string }[] = [
  { id: "delivered", word: "Delivered", status: "ok", count: "12,372" },
  { id: "opened", word: "Opened", status: "ok", count: "5,981" },
  { id: "clicked", word: "Clicked", status: "ok", count: "870" },
  { id: "returned", word: "Returned", status: "fail", count: "39" },
  { id: "complained", word: "Marked as spam", status: "warn", count: "0" },
  { id: "unsubscribed", word: "Unsubscribed", status: "unknown", count: "113" },
];

type Recipient = {
  id: string;
  name?: string;
  email: string;
  inbox: string;
  outcome: Outcome;
  at: string;
};

const RECIPIENTS: Recipient[] = [
  {
    id: "con_014220",
    name: "Selin Vasquez",
    email: "selin.vasquez@example.org",
    inbox: "Gmail",
    outcome: "clicked",
    at: "11-04 18:12",
  },
  {
    id: "con_000005",
    name: "Marta Silveira",
    email: "marta@example.net",
    inbox: "Outlook.com",
    outcome: "unsubscribed",
    at: "11-03 10:15",
  },
  {
    id: "con_000007",
    name: "Tomas Becker",
    email: "tomas@example.org",
    inbox: "Gmail",
    outcome: "opened",
    at: "11-03 09:48",
  },
  {
    id: "con_000001",
    name: "Lena Hartmann",
    email: "lena@example.org",
    inbox: "Apple iCloud",
    outcome: "clicked",
    at: "11-03 09:31",
  },
  {
    id: "con_012870",
    name: "Yara Rossi",
    email: "yara.rossi2@example.com",
    inbox: "Gmail",
    outcome: "opened",
    at: "11-03 09:22",
  },
  {
    id: "con_009311",
    email: "noor.okafor@example.net",
    inbox: "Other",
    outcome: "returned",
    at: "11-03 09:14",
  },
  {
    id: "con_000002",
    name: "Rafael Costa",
    email: "rafael@example.net",
    inbox: "Microsoft 365",
    outcome: "delivered",
    at: "11-03 09:14",
  },
];

const outcomeOf = (id: Outcome) => OUTCOMES.find((o) => o.id === id) ?? OUTCOMES[0];

const RECIPIENT_COLUMNS: Column<Recipient>[] = [
  { id: "person", header: "Person", cell: (r) => r.name ?? r.email },
  { id: "email", header: "Email", width: 250, cell: (r) => r.email },
  { id: "inbox", header: "Inbox", width: 150, cell: (r) => r.inbox },
  {
    id: "outcome",
    header: "Outcome",
    width: 160,
    cell: (r) => {
      const o = outcomeOf(r.outcome);
      return (
        <Status
          status={o?.status ?? "ok"}
          icon={r.outcome === "unsubscribed" ? <Ico name="ban" size={14} /> : undefined}
        >
          {o?.word}
        </Status>
      );
    },
  },
  { id: "at", header: "When, UTC", width: 120, align: "end", mono: true, cell: (r) => r.at },
];

export function NewsletterRecipientsScreen() {
  const [outcome, setOutcome] = useState<Outcome>();
  const picked = outcome ? outcomeOf(outcome) : undefined;
  const rows = outcome
    ? RECIPIENTS.filter(
        (r) =>
          r.outcome === outcome ||
          (outcome === "opened" && r.outcome === "clicked") ||
          (outcome === "delivered" && r.outcome !== "returned"),
      )
    : RECIPIENTS;
  return (
    <Frame
      current="recipients"
      description={
        <>
          Sent 11-03 09:00 UTC to 12,411 people, Product updates. <Status status="ok">Sent</Status>
        </>
      }
      actions={
        <>
          <Button>Duplicate</Button>
          <Button render={<a href="#infrastructure/messages?newsletter=october-product-update" />}>
            Messages
            <Ico name="arrow" />
          </Button>
        </>
      }
    >
      <Toolbar>
        <Search label="Search name or email" />
        {picked ? (
          <FilterChip label="Outcome" value={picked.word} onRemove={() => setOutcome(undefined)} />
        ) : (
          <Menu.Root>
            <Menu.Trigger render={<FilterChip label="Outcome" />} />
            <Menu.Popup align="start">
              {OUTCOMES.map((o) => (
                <Menu.Item key={o.id} onClick={() => setOutcome(o.id)}>
                  {o.word}
                  <span className="af-mono">{o.count}</span>
                </Menu.Item>
              ))}
            </Menu.Popup>
          </Menu.Root>
        )}
      </Toolbar>
      <DataTable
        label="Recipients"
        columns={RECIPIENT_COLUMNS}
        rows={rows}
        rowKey={(r) => r.id}
        rowHref={(r) => `#messaging/contacts/${r.id}`}
        rowNavigation
        footer={footer(Number((picked?.count ?? "12,411").replace(/,/g, "")), true)}
      />
    </Frame>
  );
}

type Topic = { name: string; people: string; sent: string; last: string };

const TOPICS: Topic[] = [
  { name: "Product updates", people: "15,541", sent: "11", last: "11-03" },
  { name: "Offers", people: "12,880", sent: "4", last: "11-18" },
  { name: "Tips", people: "9,212", sent: "6", last: "10-27" },
  { name: "Events", people: "4,120", sent: "2", last: "09-14" },
];

export function TopicsScreen() {
  return (
    <Console view="messaging" page="topics">
      <PageHeader
        crumbs="Messaging"
        title="Topics"
        count={4}
        actions={
          <Button variant="primary">
            <Ico name="plus" />
            New topic
          </Button>
        }
      />
      <DataTable
        label="Topics"
        columns={[
          { id: "name", header: "Topic", cell: (t) => t.name },
          {
            id: "people",
            header: "People",
            width: 120,
            align: "end",
            mono: true,
            cell: (t) => t.people,
          },
          {
            id: "sent",
            header: "Newsletters sent",
            width: 150,
            align: "end",
            mono: true,
            cell: (t) => t.sent,
          },
          {
            id: "last",
            header: "Last sent",
            width: 120,
            align: "end",
            mono: true,
            cell: (t) => t.last,
          },
        ]}
        rows={TOPICS}
        rowKey={(t) => t.name}
        rowHref={(t) => `#messaging/topics/${t.name.toLowerCase().replace(/\s+/g, "-")}`}
        rowNavigation
      />
    </Console>
  );
}
