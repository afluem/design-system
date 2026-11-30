import {
  Button,
  Card,
  type Column,
  DataTable,
  Identity,
  KeyValue,
  Menu,
  PageHeader,
  SecretDialog,
  useShortcut,
} from "@afluem/react";
import { useState } from "react";
import { Ico, RowMenu, Settings } from "./console.tsx";

const none = <span className="af-muted">No access</span>;

const actions = <span className="af-sr">Actions</span>;

type Member = {
  name: string;
  email: string;
  role: "Admin" | "Member";
  journeys: string | null;
  infrastructure: string | null;
  active: string;
};

const MEMBERS: Member[] = [
  {
    name: "Ana Souza",
    email: "ana@acme.example",
    role: "Admin",
    journeys: "Edit and approve",
    infrastructure: "Operate",
    active: "Now",
  },
  {
    name: "Tiago Ferraz",
    email: "tiago@acme.example",
    role: "Member",
    journeys: "Edit and approve",
    infrastructure: null,
    active: "2 hours ago",
  },
  {
    name: "Carla Mendes",
    email: "carla@acme.example",
    role: "Member",
    journeys: "Edit",
    infrastructure: null,
    active: "Yesterday",
  },
  {
    name: "Diego Rocha",
    email: "diego@acme.example",
    role: "Member",
    journeys: null,
    infrastructure: "Operate",
    active: "Now",
  },
];

const MEMBER_COLUMNS: Column<Member>[] = [
  { id: "member", header: "Member", cell: (m) => <Identity name={m.name} detail={m.email} /> },
  { id: "role", header: "Role", width: 110, cell: (m) => m.role },
  { id: "journeys", header: "Journeys", width: 170, cell: (m) => m.journeys ?? none },
  {
    id: "infrastructure",
    header: "Infrastructure",
    width: 150,
    cell: (m) => m.infrastructure ?? none,
  },
  {
    id: "active",
    header: "Last active",
    width: 120,
    mono: true,
    cell: (m) => <span className="af-muted">{m.active}</span>,
  },
  {
    id: "actions",
    header: actions,
    width: 52,
    cell: (m) => (
      <RowMenu name={m.name}>
        <Menu.Item>Change access</Menu.Item>
        <Menu.Item>{m.role === "Admin" ? "Make member" : "Make admin"}</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="danger">Remove from workspace</Menu.Item>
      </RowMenu>
    ),
  },
];

export function MembersScreen() {
  return (
    <Settings page="members">
      <PageHeader
        crumbs="Settings"
        title="Members"
        count={4}
        actions={<Button variant="primary">Invite members</Button>}
      />
      <DataTable label="Members" columns={MEMBER_COLUMNS} rows={MEMBERS} rowKey={(m) => m.email} />
    </Settings>
  );
}

type ApiKey = {
  name: string;
  preview: string;
  access: string;
  created: string;
  expires: string;
  rolled?: boolean;
  used: string;
};

const KEYS: ApiKey[] = [
  {
    name: "prod-billing",
    preview: "afl_live_7Qm2...0aZe",
    access: "Send only",
    created: "2026-11-29",
    expires: "2027-02-27",
    used: "Just now",
  },
  {
    name: "prod-billing-old",
    preview: "afl_live_Ld3x...9kQe",
    access: "Send only",
    created: "2026-08-30",
    expires: "2026-11-28",
    rolled: true,
    used: "Through the API, 14:02",
  },
  {
    name: "journeys-agent",
    preview: "afl_live_Pz8a...2rVb",
    access: "Read and send",
    created: "2026-11-01",
    expires: "Never",
    used: "Through MCP, 14:26",
  },
  {
    name: "staging-tests",
    preview: "afl_live_Tq4e...5yJm",
    access: "Send only",
    created: "2026-10-02",
    expires: "2026-12-31",
    used: "Never used",
  },
];

const KEY_COLUMNS: Column<ApiKey>[] = [
  {
    id: "key",
    header: "Key",
    mono: true,
    cell: (k) => <b className="af-strong">{k.name}</b>,
    detail: (k) => k.preview,
  },
  { id: "access", header: "Access", width: 130, cell: (k) => k.access },
  {
    id: "created",
    header: "Created",
    width: 120,
    mono: true,
    cell: (k) => <span className="af-muted">{k.created}</span>,
  },
  {
    id: "expires",
    header: "Expires",
    width: 220,
    mono: true,
    cell: (k) => (
      <>
        {k.expires}
        {k.rolled ? <span className="af-muted"> (rolled)</span> : null}
      </>
    ),
  },
  {
    id: "used",
    header: "Last used",
    width: 200,
    mono: true,
    cell: (k) => <span className="af-muted">{k.used}</span>,
  },
  {
    id: "actions",
    header: actions,
    width: 52,
    cell: (k) => (
      <RowMenu name={k.name}>
        <Menu.Item>Roll key</Menu.Item>
        <Menu.Item>Edit access</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="danger">Revoke key</Menu.Item>
      </RowMenu>
    ),
  },
];

function CreateKey({ onCreate }: { onCreate: () => void }) {
  useShortcut({ keys: "c", description: "Create API key", group: "API keys", run: onCreate });
  return (
    <Button variant="primary" onClick={onCreate}>
      Create API key
    </Button>
  );
}

export function ApiKeysScreen({ justCreated = false }: { justCreated?: boolean } = {}) {
  const [created, setCreated] = useState(justCreated);
  return (
    <Settings page="api-keys">
      <PageHeader
        crumbs="Settings"
        title="API keys"
        count={KEYS.length}
        actions={<CreateKey onCreate={() => setCreated(true)} />}
      />
      <DataTable label="API keys" columns={KEY_COLUMNS} rows={KEYS} rowKey={(k) => k.name} />
      <SecretDialog
        open={created}
        onOpenChange={setCreated}
        title="API key prod-billing created"
        secret="afl_live_7Qm2Vx9KcT4pN8wR3sB6yD1fH5jL0aZe"
      >
        <dl className="af-kv af-kv--wide">
          <dt>Access</dt>
          <dd>Send only</dd>
          <dt>Expires</dt>
          <dd className="af-mono">2027-02-27</dd>
        </dl>
      </SecretDialog>
    </Settings>
  );
}

type SmtpCredential = {
  username: string;
  from: string;
  created: string;
  used: string;
};

const CREDENTIALS: SmtpCredential[] = [
  {
    username: "smtp-relay-01",
    from: "*@example.com",
    created: "2026-06-12",
    used: "From 198.51.100.7, 14:31",
  },
  {
    username: "legacy-crm",
    from: "crm@example.com",
    created: "2025-12-03",
    used: "From 198.51.100.22, 2026-11-28",
  },
  {
    username: "printer-3f",
    from: "scans@example.com",
    created: "2026-09-18",
    used: "Never used",
  },
];

const CREDENTIAL_COLUMNS: Column<SmtpCredential>[] = [
  {
    id: "username",
    header: "Username",
    mono: true,
    cell: (c) => <b className="af-strong">{c.username}</b>,
  },
  { id: "from", header: "May send as", width: 190, mono: true, cell: (c) => c.from },
  {
    id: "created",
    header: "Created",
    width: 120,
    mono: true,
    cell: (c) => <span className="af-muted">{c.created}</span>,
  },
  {
    id: "used",
    header: "Last used",
    width: 260,
    mono: true,
    cell: (c) => <span className="af-muted">{c.used}</span>,
  },
  {
    id: "actions",
    header: actions,
    width: 52,
    cell: (c) => (
      <RowMenu name={c.username}>
        <Menu.Item>Reset password</Menu.Item>
        <Menu.Item>Edit sender</Menu.Item>
        <Menu.Separator />
        <Menu.Item variant="danger">Delete credential</Menu.Item>
      </RowMenu>
    ),
  },
];

function CreateCredential() {
  const create = () => {};
  useShortcut({
    keys: "c",
    description: "Create SMTP credential",
    group: "SMTP credentials",
    run: create,
  });
  return (
    <Button variant="primary" onClick={create}>
      <Ico name="plus" />
      Create credential
    </Button>
  );
}

export function SmtpCredentialsScreen() {
  return (
    <Settings page="smtp-credentials">
      <PageHeader
        crumbs="Settings"
        title="SMTP credentials"
        count={CREDENTIALS.length}
        actions={<CreateCredential />}
      />
      <div className="af-stack af-stack--loose">
        <Card title="Connection" padded>
          <KeyValue
            wide
            items={[
              { label: "Host", value: "mail.example.com", mono: true },
              { label: "Port", value: "587, STARTTLS; or 465, TLS", mono: true },
              { label: "Auth", value: "PLAIN, LOGIN", mono: true },
            ]}
          />
        </Card>
        <DataTable
          label="SMTP credentials"
          columns={CREDENTIAL_COLUMNS}
          rows={CREDENTIALS}
          rowKey={(c) => c.username}
        />
      </div>
    </Settings>
  );
}
