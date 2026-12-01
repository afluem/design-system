import {
  AuthorShare,
  Avatar,
  BarChart,
  type BarSeries,
  Button,
  Card,
  type CheckGroup,
  Checklist,
  type Column,
  Composer,
  DataTable,
  Dialog,
  EditorBlock,
  EditorRow,
  EmailMeta,
  Field,
  Input,
  Legend,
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
  Switch,
  Tabs,
  Tag,
  TemplateEditor,
  type TemplateOption,
  TemplatePicker,
  useShortcut,
} from "@afluem/react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { Console, Ico } from "./console.tsx";

const HELVETICA = "Helvetica, Arial, sans-serif";
const dash = <span className="af-muted">-</span>;
const mono = (text: string) => <span className="af-mono">{text}</span>;

const person = (name: string, note: ReactNode) => (
  <span className="af-author">
    <Avatar kind="person" name={name} />
    <b>{name}</b> {note}
  </span>
);

type Starter =
  | "product-update"
  | "announcement"
  | "digest"
  | "offer"
  | "event-invite"
  | "letter"
  | "welcome"
  | "changelog"
  | "blank";

/** The templates every workspace starts with, in the order New shows them. */
export const STARTERS: TemplateOption<Starter>[] = [
  {
    value: "product-update",
    label: "Product update",
    hint: "What shipped, one block per change",
    blocks: ["logo", "heading", "text", "item", "item", "item"],
  },
  {
    value: "announcement",
    label: "Announcement",
    hint: "One big piece of news and one button",
    blocks: ["bar", "image", "heading", "text", "text", "button"],
  },
  {
    value: "digest",
    label: "Digest",
    hint: "A roundup of links or posts in two columns",
    blocks: ["logo", "heading", "columns", "columns", "columns", "columns"],
  },
  {
    value: "offer",
    label: "Offer",
    hint: "A discount with an end date and a code",
    blocks: ["logo", "heading", "text", "image", "button", "text"],
  },
  {
    value: "event-invite",
    label: "Event invite",
    hint: "Date, place or link, and a calendar file",
    blocks: ["logo", "date", "heading", "text", "image", "button"],
  },
  {
    value: "letter",
    label: "Letter",
    hint: "Plain text from a person, reads like a reply",
    blocks: ["text", "text", "text", "text", "text", "text", "text", "text"],
  },
  {
    value: "welcome",
    label: "Welcome",
    hint: "For new contacts on a topic, sent once",
    blocks: ["logo", "heading", "text", "text", "image", "button"],
  },
  {
    value: "changelog",
    label: "Changelog",
    hint: "Dated entries, written from your release notes",
    blocks: ["logo", "heading", "text", "text", "heading", "text", "text"],
  },
  {
    value: "blank",
    label: "Blank",
    hint: "Your logo and footer, nothing else",
    blocks: [],
  },
];

type Newsletter = {
  id: string;
  subject: string;
  by: string;
  status: StatusKind;
  word: string;
  topic: string;
  people: string;
  when?: string;
  delivered?: string;
  opened?: string;
  clicked?: string;
};

const NEWSLETTERS: Newsletter[] = [
  {
    id: "november-product-update",
    subject: "November product update",
    by: "Drafted by the agent, edited by Ana Souza",
    status: "info",
    word: "In review",
    topic: "Product updates",
    people: "12,203",
  },
  {
    id: "annual-offer",
    subject: "30% off annual plans until Dec 5",
    by: "Ana Souza",
    status: "info",
    word: "Scheduled",
    topic: "Offers",
    people: "12,880",
    when: "12-02 09:00",
  },
  {
    id: "december-roadmap",
    subject: "December roadmap",
    by: "Tiago Ferraz",
    status: "unknown",
    word: "Draft",
    topic: "Product updates",
    people: "12,203",
  },
  {
    id: "october-product-update",
    subject: "October product update",
    by: "Drafted by the agent, approved by Tiago Ferraz",
    status: "ok",
    word: "Sent",
    topic: "Product updates",
    people: "15,448",
    when: "11-03 09:00",
    delivered: "99.7%",
    opened: "49.1%",
    clicked: "7.2%",
  },
  {
    id: "first-week",
    subject: "What teams send in their first week",
    by: "Ana Souza",
    status: "ok",
    word: "Sent",
    topic: "Tips",
    people: "9,212",
    when: "10-27 14:00",
    delivered: "99.5%",
    opened: "44.0%",
    clicked: "5.8%",
  },
  {
    id: "q3-changelog",
    subject: "Q3 changelog",
    by: "Drafted by the agent, approved by Ana Souza",
    status: "ok",
    word: "Sent",
    topic: "Product updates",
    people: "15,120",
    when: "10-06 09:00",
    delivered: "99.8%",
    opened: "47.3%",
    clicked: "8.1%",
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
    width: 120,
    align: "end",
    mono: true,
    cell: (n) => n.when ?? dash,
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

function NewDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [kind, setKind] = useState<Kind>("newsletter");
  const [ask, setAsk] = useState("");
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
          <Composer
            label="Ask the agent to draft it"
            placeholder="Write the November product update from the changelog since Nov 3"
            value={ask}
            onValueChange={setAsk}
            onSend={() => onOpenChange(false)}
            tools={<Tag>Changelog, Nov 3 to 30</Tag>}
          />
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
          <>
            <Button render={<a href="#messaging/newsletters/ask" />}>
              <Ico name="chat" />
              Ask the agent
            </Button>
            <Button variant="primary" onClick={() => setOpen(true)}>
              <Ico name="plus" />
              New
            </Button>
          </>
        }
      />
      <Metrics>
        <Metric label="Sent, 30 days" value="61,240" detail="4 newsletters, 129 unsubscribed" />
        <Metric label="Delivered" value="99.6" unit="%" detail="+0.1 pt" />
        <Metric label="Opened" value="48.6" unit="%" detail="+4.2 pt vs last 10" tone="ok" />
        <Metric label="Clicked" value="6.9" unit="%" detail="-0.3 pt vs last 10" />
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
    "A change, three times: image, title, text, link",
    "Button to the full changelog",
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
  const [agent, setAgent] = useState(true);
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
          <PanelSection title="Fill it">
            <Switch
              label="Draft with the agent"
              hint="From the changelog, Nov 3 to 30"
              checked={agent}
              onCheckedChange={setAgent}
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
  current: "content" | "checks" | "report";
  description: ReactNode;
  actions: ReactNode;
  children: ReactNode;
}) {
  const sent = current === "report";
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
          <EditorRow by="agent">
            <EditorBlock style={{ paddingTop: 24 }}>
              <div style={{ font: `700 20px/1 ${HELVETICA}`, letterSpacing: "-0.02em" }}>acme</div>
            </EditorBlock>
          </EditorRow>
          <EditorRow by="agent">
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
          <EditorRow by="agent">
            <EditorBlock>
              <Change
                title="Topics people choose."
                text="Each newsletter goes to a topic, and people pick the topics they want."
              />
            </EditorBlock>
          </EditorRow>
          <EditorRow by="agent">
            <EditorBlock>
              <Change
                title="Reports by inbox."
                text="See how Gmail, Outlook and iCloud treated each send."
              />
            </EditorBlock>
          </EditorRow>
          <EditorRow by="agent">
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
            <PanelRow label="Topic">Product updates</PanelRow>
            <PanelRow label="Segment">Active in 90 days</PanelRow>
            <PanelRow label="Suppressed, left out">{mono("214")}</PanelRow>
            <PanelRow label={<b className="af-strong">Gets it</b>}>
              <b className="af-mono">12,203</b>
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
                { by: "agent", blocks: 5 },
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
        title: "{first_name} is empty for 1,912 people",
        detail: 'They would read "Hi , three things shipped". Set a fallback such as "there".',
        value: "1,912",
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

export function NewsletterChecksScreen() {
  const [when, setWhen] = useState("schedule");
  return (
    <Frame
      current="checks"
      description={
        <>
          12,203 people, Product updates. <Status status="info">In review</Status>
        </>
      }
      actions={
        <>
          <Button>Request changes</Button>
          <Button variant="primary">
            <Ico name="check" />
            {when === "now" ? "Approve and send" : "Approve and schedule"}
          </Button>
        </>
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
              <Status status="info">Waiting</Status>
            </PanelRow>
            <PanelRow label={person("Ana Souza", "requested, 14:44")} />
            <PanelRow
              label={
                <span className="af-author">
                  <Avatar kind="agent" />
                  Drafted from the changelog
                </span>
              }
            />
          </PanelSection>
          <PanelSection title="When">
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
                <Field label="Date and time, UTC">
                  <Input mono defaultValue="2026-12-02 09:00" />
                </Field>
              ) : null}
            </div>
          </PanelSection>
          <PanelSection title="Summary">
            <PanelRow label="Gets it">
              <b className="af-mono">12,203</b>
            </PanelRow>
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
  { id: "opened", label: "Opened", tone: "airmail" },
  { id: "clicked", label: "Clicked", tone: "ok" },
];

const OPENS = [
  2400, 2084, 1360, 960, 720, 640, 680, 760, 600, 480, 400, 320, 280, 240, 200, 180, 200, 280, 360,
  400, 320, 240, 180, 140,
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
    sent: "6,920",
    delivered: "99.9%",
    opened: "52.0%",
    clicked: "7.9%",
    spam: "0.01%",
  },
  {
    provider: "Outlook.com",
    sent: "2,110",
    delivered: "99.4%",
    opened: "41.3%",
    clicked: "5.6%",
    spam: "0.05%",
  },
  {
    provider: "Microsoft 365",
    sent: "1,840",
    delivered: "99.2%",
    opened: "44.8%",
    clicked: "8.4%",
    spam: "0.00%",
  },
  {
    provider: "Apple iCloud",
    sent: "1,220",
    delivered: "100.0%",
    opened: "61.2%",
    clicked: "6.1%",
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
  { url: "example.net/changelog", clicks: "612" },
  { url: "example.net/import", clicks: "301" },
  { url: "example.net/pricing", clicks: "148" },
  { url: "example.net/docs/topics", clicks: "51" },
];

export function NewsletterReportScreen() {
  return (
    <Frame
      current="report"
      description={
        <>
          Sent 11-03 09:00 UTC to 15,448 people, Product updates. <Status status="ok">Sent</Status>
        </>
      }
      actions={
        <>
          <Button>Duplicate</Button>
          <Button render={<a href="#infrastructure/messages" />}>
            Messages
            <Ico name="arrow" />
          </Button>
        </>
      }
    >
      <Metrics>
        <Metric label="Delivered" value="99.7" unit="%" detail="15,402 of 15,448, 46 bounced" />
        <Metric label="Opened" value="49.1" unit="%" detail="+4.2 pt vs last 10" tone="ok" />
        <Metric label="Clicked" value="7.2" unit="%" detail="+0.6 pt vs last 10" tone="ok" />
        <Metric label="Unsubscribed" value="0.18" unit="%" detail="28, from this topic" />
      </Metrics>
      <div className="af-columns af-columns--lead">
        <Card title="Opens by hour, first 24 hours" aside={<Legend series={OPEN_SERIES} />}>
          <BarChart
            label="Opens and clicks by hour in the first 24 hours after the send"
            series={OPEN_SERIES}
            data={OPENS.map((opens, i) => {
              const hour = `${String((9 + i) % 24).padStart(2, "0")}:00`;
              return {
                label: hour,
                title: `Nov ${i < 15 ? 3 : 4}, ${hour}`,
                values: [opens - Math.round(opens * 0.15), Math.round(opens * 0.15)],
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
