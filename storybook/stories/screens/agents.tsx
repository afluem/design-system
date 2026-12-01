import {
  Alert,
  AlertMark,
  type Author,
  Button,
  Card,
  Checkbox,
  CodeBlock,
  type Column,
  DataTable,
  Dialog,
  Identity,
  KeyValue,
  LoadMore,
  Menu,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  RadioGroup,
  Status,
  type StatusKind,
  Tabs,
  useShortcut,
  useToast,
} from "@afluem/react";
import { type ReactNode, useEffect, useState } from "react";
import { Ico, RowMenu, Settings } from "./console.tsx";

export const CLAUDE: Author = { agent: "Claude Code, Ana Souza" };
export const CURSOR: Author = { agent: "Cursor, Tiago Ferraz" };

export const MCP_URL = "https://mail.example.com/mcp";
const OPENAPI_URL = "https://mail.example.com/api/openapi.yaml";

const mono = (text: string) => <span className="af-mono">{text}</span>;
const muted = (text: ReactNode) => <span className="af-muted">{text}</span>;
const actions = <span className="af-sr">Actions</span>;

export type Scope =
  | "contacts:read"
  | "contacts:read:pii"
  | "contacts:write"
  | "drafts:write"
  | "tests:send"
  | "reports:read";

export const SCOPES: { id: Scope; text: string }[] = [
  { id: "contacts:read", text: "Read contacts, with addresses masked" },
  { id: "contacts:read:pii", text: "Read full addresses and names" },
  { id: "contacts:write", text: "Add and change contacts; an import waits for a person" },
  { id: "drafts:write", text: "Draft newsletters, journeys and templates, and ask for review" },
  { id: "tests:send", text: "Send tests to workspace members" },
  { id: "reports:read", text: "Read reports and recipients" },
];

type Connection = {
  id: string;
  client: string;
  owner: string;
  through: "MCP" | "API key";
  connected: string;
  scopes: Scope[];
  last: string;
  lastTime: string;
  calls: string;
};

const CONNECTIONS: Connection[] = [
  {
    id: "claude-code-ana",
    client: "Claude Code",
    owner: "Ana Souza",
    through: "MCP",
    connected: "2026-11-12",
    scopes: ["contacts:read", "contacts:write", "drafts:write", "tests:send", "reports:read"],
    last: "Asked for review of November product update",
    lastTime: "14:44",
    calls: "1,284",
  },
  {
    id: "cursor-tiago",
    client: "Cursor",
    owner: "Tiago Ferraz",
    through: "MCP",
    connected: "2026-11-20",
    scopes: ["contacts:read", "drafts:write", "tests:send"],
    last: "Changed Win back to version 3",
    lastTime: "13:58",
    calls: "312",
  },
  {
    id: "chatgpt-carla",
    client: "ChatGPT",
    owner: "Carla Mendes",
    through: "MCP",
    connected: "2026-11-25",
    scopes: ["reports:read"],
    last: "Read the report of October product update",
    lastTime: "28 Nov",
    calls: "41",
  },
  {
    id: "release-notes-bot-ana",
    client: "release-notes-bot",
    owner: "Ana Souza",
    through: "API key",
    connected: "2026-10-02",
    scopes: ["drafts:write", "reports:read"],
    last: "Drafted November product update",
    lastTime: "3 Nov",
    calls: "96",
  },
];

const name = (c: Connection) => `${c.client}, ${c.owner}`;

const CONNECTION_COLUMNS: Column<Connection>[] = [
  {
    id: "connection",
    header: "Connection",
    cell: (c) => (
      <Identity kind="agent" name={name(c)} detail={`${c.through}, connected ${c.connected}`} />
    ),
  },
  {
    id: "scopes",
    header: "Scopes",
    width: 280,
    cell: (c) => <span className="af-mono af-muted af-truncate">{c.scopes.join(", ")}</span>,
  },
  {
    id: "last",
    header: "Last activity",
    width: 260,
    cell: (c) => <span className="af-truncate">{c.last}</span>,
    detail: (c) => c.lastTime,
  },
  {
    id: "calls",
    header: "Calls, 7 days",
    width: 110,
    align: "end",
    mono: true,
    cell: (c) => c.calls,
  },
  {
    id: "actions",
    header: actions,
    width: 52,
    cell: (c) => (
      <RowMenu name={name(c)}>
        <Menu.Item render={<a href={`#settings/agents/${c.id}`} />}>Open activity</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="danger">Revoke connection</Menu.Item>
      </RowMenu>
    ),
  },
];

function ConnectButton() {
  useShortcut({
    keys: "c",
    description: "Connect an agent",
    group: "Agents",
    run: () => {
      window.location.hash = "#settings/agents/connect";
    },
  });
  return (
    <Button variant="primary" render={<a href="#settings/agents/connect" />}>
      <Ico name="plus" />
      Connect an agent
    </Button>
  );
}

function Rules() {
  const [imports, setImports] = useState(false);
  const [pii, setPii] = useState("admins");
  const toast = useToast();
  return (
    <Card title="Rules" padded>
      <form
        className="af-form"
        onSubmit={(event) => {
          event.preventDefault();
          toast.add({ title: "Rules saved" });
        }}
      >
        <Checkbox
          label="Agents import contacts without a person's confirmation"
          checked={imports}
          onChange={(event) => setImports(event.currentTarget.checked)}
        />
        <RadioGroup
          label={<>Who may grant {mono("contacts:read:pii")}</>}
          value={pii}
          onValueChange={setPii}
          options={[
            { value: "nobody", label: "Nobody" },
            { value: "admins", label: "Admins" },
            { value: "members", label: "Members with Edit and approve on Messaging" },
          ]}
        />
        <div>
          <Button type="submit">Save rules</Button>
        </div>
      </form>
    </Card>
  );
}

function ConsentDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const [granted, setGranted] = useState<Set<Scope>>(
    () => new Set(SCOPES.map((s) => s.id).filter((s) => s !== "contacts:read:pii")),
  );
  const toast = useToast();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange} disablePointerDismissal>
      <Dialog.Popup wide>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onOpenChange(false);
            toast.add({
              title: "Claude Code, Ana Souza connected",
              description: `${granted.size} scopes. Return to Claude Code.`,
            });
          }}
        >
          <Dialog.Body className="af-form">
            <Dialog.Title>Connect Claude Code to Acme</Dialog.Title>
            <KeyValue
              wide
              items={[
                { label: "Client", value: "Claude Code" },
                { label: "Workspace", value: "Acme" },
                { label: "Signed in", value: "Ana Souza" },
                { label: "Returns to", value: "localhost:53682", mono: true },
              ]}
            />
            <fieldset className="af-choices">
              <legend>It may</legend>
              {SCOPES.map((scope) => (
                <Checkbox
                  key={scope.id}
                  label={mono(scope.id)}
                  hint={scope.text}
                  checked={granted.has(scope.id)}
                  onChange={(event) => {
                    const on = event.currentTarget.checked;
                    setGranted((current) => {
                      const next = new Set(current);
                      if (on) next.add(scope.id);
                      else next.delete(scope.id);
                      return next;
                    });
                  }}
                />
              ))}
            </fieldset>
            <Alert
              title={
                <>
                  It <AlertMark>cannot approve</AlertMark>, send or turn on.
                </>
              }
            >
              A person does that in the console.
            </Alert>
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button>Cancel</Button>} />
            <Button variant="primary" type="submit" disabled={granted.size === 0}>
              Allow Claude Code
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

function Agents({ consent }: { consent: boolean }) {
  const [open, setOpen] = useState(consent);
  return (
    <>
      <PageHeader
        crumbs="Settings"
        title="Agents"
        count={CONNECTIONS.length}
        actions={<ConnectButton />}
      />
      <div className="af-stack af-stack--loose">
        <DataTable
          label="Agent connections"
          columns={CONNECTION_COLUMNS}
          rows={CONNECTIONS}
          rowKey={(c) => c.id}
          rowHref={(c) => `#settings/agents/${c.id}`}
          rowNavigation
        />
        <Rules />
      </div>
      <ConsentDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

export function AgentsScreen({ consent = false }: { consent?: boolean } = {}) {
  return (
    <Settings page="agents">
      <Agents consent={consent} />
    </Settings>
  );
}

type Activity = {
  id: string;
  time: string;
  what: ReactNode;
  tool: string;
  status: StatusKind;
  word: string;
};

const link = (href: string, text: string) => <a href={href}>{text}</a>;

const ACTIVITY: Activity[] = [
  {
    id: "review",
    time: "14:44",
    what: (
      <>
        Asked for review of{" "}
        {link("#messaging/newsletters/november-product-update/checks", "November product update")}
      </>
    ),
    tool: "request_review",
    status: "info",
    word: "Waiting",
  },
  {
    id: "checks",
    time: "14:43",
    what: <>Ran checks on version 2: 2 warnings</>,
    tool: "run_newsletter_checks",
    status: "ok",
    word: "Ok",
  },
  {
    id: "content",
    time: "14:41",
    what: <>Changed 3 blocks of November product update</>,
    tool: "update_newsletter",
    status: "ok",
    word: "Ok",
  },
  {
    id: "test",
    time: "14:40",
    what: <>Sent a test to ana@acme.example</>,
    tool: "send_test",
    status: "ok",
    word: "Delivered",
  },
  {
    id: "refused",
    time: "14:39",
    what: <>Test to lena@example.org: not a member</>,
    tool: "send_test",
    status: "fail",
    word: "Refused",
  },
  {
    id: "import",
    time: "14:38",
    what: (
      <>
        Proposed the import of{" "}
        {link("#messaging/contacts/import/trial-signups-nov", "trial-signups-nov.csv")}
      </>
    ),
    tool: "propose_contact_import",
    status: "info",
    word: "Waiting",
  },
  {
    id: "comments",
    time: "11:20",
    what: (
      <>
        Read the comments on{" "}
        {link("#messaging/journeys/renewal-reminders", "Your renewal is in 7 days")}
      </>
    ),
    tool: "list_review_comments",
    status: "ok",
    word: "Ok",
  },
];

const ACTIVITY_COLUMNS: Column<Activity>[] = [
  { id: "time", header: "Time, UTC", width: 90, mono: true, cell: (a) => a.time },
  {
    id: "what",
    header: "What",
    cell: (a) => <span className="af-truncate">{a.what}</span>,
    detail: (a) => <span className="af-mono">{a.tool}</span>,
  },
  {
    id: "result",
    header: "Result",
    width: 120,
    cell: (a) => <Status status={a.status}>{a.word}</Status>,
  },
];

function RevokeDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const toast = useToast();
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Popup>
        <Dialog.Body className="af-form">
          <Dialog.Title>Revoke Claude Code, Ana Souza?</Dialog.Title>
          <Dialog.Description>
            Its calls stop working at once. What it drafted stays, with its name.
          </Dialog.Description>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button>Cancel</Button>} />
          <Button
            variant="danger"
            onClick={() => {
              onOpenChange(false);
              toast.add({ title: "Revoked Claude Code, Ana Souza" });
            }}
          >
            Revoke connection
          </Button>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

export function AgentConnectionScreen() {
  const [revoking, setRevoking] = useState(false);
  const connection = CONNECTIONS[0] as Connection;
  return (
    <Settings page="agents">
      <PageHeader
        crumbs="Settings"
        title="Claude Code, Ana Souza"
        description="Connected through MCP by Ana Souza, 2026-11-12"
        actions={
          <Button variant="danger" onClick={() => setRevoking(true)}>
            Revoke connection
          </Button>
        }
      />
      <div className="af-split">
        <DataTable
          label="Activity"
          columns={ACTIVITY_COLUMNS}
          rows={ACTIVITY}
          rowKey={(a) => a.id}
          footer={<LoadMore shown={7} total={1284} onLoadMore={() => {}} />}
        />
        <Panel label="Connection">
          <PanelSection title="Connection">
            <PanelRow label="Client">Claude Code</PanelRow>
            <PanelRow label="Owner">Ana Souza</PanelRow>
            <PanelRow label="Through">MCP</PanelRow>
            <PanelRow label="Last call">{mono("14:44")}</PanelRow>
          </PanelSection>
          <PanelSection title="Scopes">
            {connection.scopes.map((scope) => (
              <PanelRow key={scope} label={mono(scope)} />
            ))}
            <PanelRow label={mono("contacts:read:pii")}>{muted("Not granted")}</PanelRow>
          </PanelSection>
          <PanelSection title="Last 7 days">
            <PanelRow label="Calls">{mono("1,284")}</PanelRow>
            <PanelRow label="Drafts changed">{mono("6")}</PanelRow>
            <PanelRow label="Reviews asked">{mono("4")}</PanelRow>
            <PanelRow label="Refused">{mono("1")}</PanelRow>
          </PanelSection>
        </Panel>
      </div>
      <RevokeDialog open={revoking} onOpenChange={setRevoking} />
    </Settings>
  );
}

type Client = "claude-code" | "claude" | "chatgpt" | "cursor" | "other";

const CLIENTS: { id: Client; label: string }[] = [
  { id: "claude-code", label: "Claude Code" },
  { id: "claude", label: "Claude desktop and web" },
  { id: "chatgpt", label: "ChatGPT" },
  { id: "cursor", label: "Cursor" },
  { id: "other", label: "Other, through the API" },
];

const CURSOR_CONFIG = `{
  "mcpServers": {
    "afluem": { "url": "${MCP_URL}" }
  }
}`;

function Steps({ client }: { client: Client }) {
  if (client === "claude-code") {
    return (
      <CodeBlock title="Terminal" code={`claude mcp add --transport http afluem ${MCP_URL}`} />
    );
  }
  if (client === "cursor") {
    return <CodeBlock title=".cursor/mcp.json" code={CURSOR_CONFIG} />;
  }
  if (client === "other") {
    return (
      <div className="af-stack">
        <CodeBlock title="OpenAPI" code={OPENAPI_URL} />
        <CodeBlock
          title="Every request"
          code={"Authorization: Bearer $AFLUEM_API_KEY\nAfluem-Agent: <client name>"}
        />
        <div>
          <Button size="sm" render={<a href="#settings/api-keys" />}>
            Create API key
          </Button>
        </div>
      </div>
    );
  }
  const where =
    client === "claude"
      ? "Settings, Connectors, Add custom connector"
      : "Settings, Apps and connectors, Create";
  return (
    <KeyValue
      wide
      items={[
        { label: "Open", value: where },
        { label: "Name", value: "Afluem" },
        { label: "URL", value: MCP_URL, mono: true },
        { label: "Sign in", value: "As yourself, in Acme" },
      ]}
    />
  );
}

const SCOPE_COLUMNS: Column<{ id: string; text: string }>[] = [
  {
    id: "scope",
    header: "Scope",
    width: 160,
    mono: true,
    cell: (s) => (s.id === "none" ? muted("No scope") : s.id),
  },
  { id: "text", header: "Lets the agent", cell: (s) => s.text },
];

export function ConnectAgentScreen({ connected = false }: { connected?: boolean } = {}) {
  const [client, setClient] = useState<Client>("claude-code");
  useEffect(() => {
    const read = () => {
      const id = new URLSearchParams(window.location.hash.split("?")[1] ?? "").get("client");
      if (CLIENTS.some((c) => c.id === id)) setClient(id as Client);
    };
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const label = CLIENTS.find((c) => c.id === client)?.label ?? "";
  return (
    <Settings page="agents">
      <PageHeader crumbs="Settings" title="Connect an agent" />
      <div className="af-split">
        <div className="af-stack af-stack--loose">
          <CodeBlock title="MCP server" code={MCP_URL} />
          <Card title="Add it to your agent">
            <div className="af-card-body af-stack">
              <Tabs
                label="Client"
                current={client}
                tabs={CLIENTS.map((c) => ({
                  id: c.id,
                  label: c.label,
                  href: `#settings/agents/connect?client=${c.id}`,
                }))}
              />
              <section aria-label={label}>
                <Steps client={client} />
              </section>
            </div>
          </Card>
          <Card title="What it may ask for">
            <DataTable
              bare
              label="Scopes"
              columns={SCOPE_COLUMNS}
              rows={[
                ...SCOPES,
                { id: "none", text: "Approve, send or turn on: a person does that in the console" },
              ]}
              rowKey={(s) => s.id}
            />
          </Card>
        </div>
        <Panel label="Connection">
          {connected ? (
            <>
              <PanelSection title="Connected">
                <PanelRow label={<Identity kind="agent" name="Claude Code, Ana Souza" />} />
                <PanelRow label="First call" note="14:32:07 UTC">
                  {mono("list_topics")}
                </PanelRow>
                <PanelRow label="Scopes">{mono("5")}</PanelRow>
              </PanelSection>
              <PanelSection title="Try it">
                <CodeBlock
                  title="Prompt"
                  code={
                    "Draft the December product update\nin Afluem from the changelog since\nDec 1. Run its checks, then ask\nTiago Ferraz to review it."
                  }
                />
              </PanelSection>
              <PanelSection title="Next">
                <PanelRow label="Activity">
                  <Button size="sm" render={<a href="#settings/agents/claude-code-ana" />}>
                    Open
                  </Button>
                </PanelRow>
              </PanelSection>
            </>
          ) : (
            <PanelSection title="Waiting">
              <PanelRow label="First call">
                <Status status="info">Not yet</Status>
              </PanelRow>
              <PanelRow label="Signs in as" note="Through OAuth, in the browser">
                Ana Souza
              </PanelRow>
            </PanelSection>
          )}
        </Panel>
      </div>
    </Settings>
  );
}
