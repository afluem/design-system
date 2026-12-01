import {
  Button,
  Card,
  type Column,
  DataTable,
  Dialog,
  Field,
  FileDrop,
  Identity,
  Input,
  KeyValue,
  Menu,
  PageHeader,
  RadioGroup,
  SecretDialog,
  Select,
  useShortcut,
  useToast,
} from "@afluem/react";
import { useRef, useState } from "react";
import { Ico, RowMenu, Settings } from "./console.tsx";
import { actionsHeader } from "./parts.tsx";

const none = <span className="af-muted">No access</span>;

type Member = {
  name: string;
  email: string;
  role: "Admin" | "Member";
  messaging: string | null;
  infrastructure: string | null;
  active: string;
  invited?: boolean;
};

const MEMBERS: Member[] = [
  {
    name: "Ana Souza",
    email: "ana@acme.example",
    role: "Admin",
    messaging: "Edit and approve",
    infrastructure: "Operate",
    active: "Now",
  },
  {
    name: "Tiago Ferraz",
    email: "tiago@acme.example",
    role: "Member",
    messaging: "Edit and approve",
    infrastructure: null,
    active: "2 hours ago",
  },
  {
    name: "Carla Mendes",
    email: "carla@acme.example",
    role: "Member",
    messaging: "Edit",
    infrastructure: null,
    active: "Yesterday",
  },
  {
    name: "Diego Rocha",
    email: "diego@acme.example",
    role: "Member",
    messaging: null,
    infrastructure: "Operate",
    active: "Now",
  },
];

const MEMBER_COLUMNS: Column<Member>[] = [
  {
    id: "member",
    header: "Member",
    cell: (m) =>
      m.invited ? (
        <Identity name={m.email} detail="Invite sent" />
      ) : (
        <Identity name={m.name} detail={m.email} />
      ),
  },
  { id: "role", header: "Role", width: 110, cell: (m) => m.role },
  { id: "messaging", header: "Messaging", width: 170, cell: (m) => m.messaging ?? none },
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
    header: actionsHeader,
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

function InviteButton({ onOpen }: { onOpen: () => void }) {
  useShortcut({ keys: "c", description: "Invite members", group: "Members", run: onOpen });
  return (
    <Button variant="primary" onClick={onOpen}>
      <Ico name="plus" />
      Invite members
    </Button>
  );
}

function InviteDialog({
  open,
  onOpenChange,
  onInvite,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInvite: (member: Member) => void;
}) {
  const email = useRef<HTMLInputElement>(null);
  const [role, setRole] = useState<"Member" | "Admin">("Member");
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Popup initialFocus={email}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const access = (key: string) => {
              const value = String(data.get(key));
              return value === "none" ? null : value;
            };
            onInvite({
              name: "",
              email: String(data.get("email")),
              role,
              messaging: access("messaging"),
              infrastructure: access("infrastructure"),
              active: "-",
              invited: true,
            });
          }}
        >
          <Dialog.Body className="af-form">
            <Dialog.Title>Invite members</Dialog.Title>
            <Field label="Email address">
              <Input ref={email} name="email" type="email" required />
            </Field>
            <RadioGroup
              label="Role"
              value={role}
              onValueChange={setRole}
              options={[
                { value: "Member", label: "Member" },
                { value: "Admin", label: "Admin" },
              ]}
            />
            <Field label="Messaging">
              <Select name="messaging" defaultValue="Edit">
                <option value="none">No access</option>
                <option>Edit</option>
                <option>Edit and approve</option>
              </Select>
            </Field>
            <Field label="Infrastructure">
              <Select name="infrastructure" defaultValue="none">
                <option value="none">No access</option>
                <option>Read</option>
                <option>Operate</option>
              </Select>
            </Field>
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button>Cancel</Button>} />
            <Button variant="primary" type="submit">
              Send invite
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

function Members({ inviting }: { inviting: boolean }) {
  const [members, setMembers] = useState(MEMBERS);
  const [open, setOpen] = useState(inviting);
  const toast = useToast();
  return (
    <>
      <PageHeader
        crumbs="Settings"
        title="Members"
        count={members.length}
        actions={<InviteButton onOpen={() => setOpen(true)} />}
      />
      <DataTable label="Members" columns={MEMBER_COLUMNS} rows={members} rowKey={(m) => m.email} />
      <InviteDialog
        open={open}
        onOpenChange={setOpen}
        onInvite={(member) => {
          setMembers((list) => [...list, member]);
          setOpen(false);
          toast.add({ title: `Invited ${member.email}` });
        }}
      />
    </>
  );
}

export function MembersScreen({ inviting = false }: { inviting?: boolean } = {}) {
  return (
    <Settings page="members">
      <Members inviting={inviting} />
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
    header: actionsHeader,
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
    header: actionsHeader,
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

function CreateCredentialButton({ onOpen }: { onOpen: () => void }) {
  useShortcut({
    keys: "c",
    description: "Create SMTP credential",
    group: "SMTP credentials",
    run: onOpen,
  });
  return (
    <Button variant="primary" onClick={onOpen}>
      <Ico name="plus" />
      Create credential
    </Button>
  );
}

function CredentialDialog({
  open,
  onOpenChange,
  onCreate,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (credential: SmtpCredential) => void;
}) {
  const username = useRef<HTMLInputElement>(null);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Popup initialFocus={username}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            onCreate({
              username: String(data.get("username")),
              from: String(data.get("from")),
              created: "2026-11-30",
              used: "Never used",
            });
          }}
        >
          <Dialog.Body className="af-form">
            <Dialog.Title>Create SMTP credential</Dialog.Title>
            <Field label="Username">
              <Input ref={username} name="username" mono required />
            </Field>
            <Field label="May send as">
              <Input name="from" mono required defaultValue="*@example.com" />
            </Field>
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button>Cancel</Button>} />
            <Button variant="primary" type="submit">
              Create credential
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

function Credentials() {
  const [credentials, setCredentials] = useState(CREDENTIALS);
  const [open, setOpen] = useState(false);
  const [created, setCreated] = useState<SmtpCredential | null>(null);
  return (
    <>
      <PageHeader
        crumbs="Settings"
        title="SMTP credentials"
        count={credentials.length}
        actions={<CreateCredentialButton onOpen={() => setOpen(true)} />}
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
          rows={credentials}
          rowKey={(c) => c.username}
        />
      </div>
      <CredentialDialog
        open={open}
        onOpenChange={setOpen}
        onCreate={(credential) => {
          setCredentials((list) => [credential, ...list]);
          setOpen(false);
          setCreated(credential);
        }}
      />
      <SecretDialog
        open={created !== null}
        onOpenChange={(next) => {
          if (!next) setCreated(null);
        }}
        title={`SMTP credential ${created?.username ?? ""} created`}
        secret="Vq7mR2xK9tLp4Nc8Wz3bHd6F"
        noun="password"
      >
        <dl className="af-kv af-kv--wide">
          <dt>Username</dt>
          <dd className="af-mono">{created?.username}</dd>
          <dt>May send as</dt>
          <dd className="af-mono">{created?.from}</dd>
        </dl>
      </SecretDialog>
    </>
  );
}

export function SmtpCredentialsScreen() {
  return (
    <Settings page="smtp-credentials">
      <Credentials />
    </Settings>
  );
}

export function BrandScreen() {
  const [logo, setLogo] = useState<{ name: string; detail: string } | undefined>({
    name: "acme-logo.png",
    detail: "480 x 120, 18 KB",
  });
  return (
    <Settings page="brand">
      <PageHeader crumbs="Settings" title="Brand" />
      <form className="af-narrow af-form" onSubmit={(event) => event.preventDefault()}>
        <Field label="Logo" help="PNG or JPG, shown 160 px wide at the top of every template.">
          <FileDrop
            label="Drop a PNG or JPG here, or choose one"
            accept=".png,.jpg,.jpeg,image/png,image/jpeg"
            file={logo}
            onFiles={([file]) =>
              setLogo(
                file
                  ? { name: file.name, detail: `${Math.round(file.size / 1024)} KB` }
                  : undefined,
              )
            }
            onRemove={() => setLogo(undefined)}
          />
        </Field>
        <Field label="Button and link color" help="Used for buttons and links.">
          <Input mono prefix="#" defaultValue="1f2328" />
        </Field>
        <Field label="Font">
          <Select defaultValue="Helvetica">
            <option>Helvetica</option>
            <option>Georgia</option>
            <option>Arial</option>
            <option>Verdana</option>
          </Select>
        </Field>
        <Field label="Postal address" help="Shown in the footer of every newsletter.">
          <Input defaultValue="Acme, 100 Example Street" />
        </Field>
        <div>
          <Button variant="primary" type="submit">
            Save brand
          </Button>
        </div>
      </form>
    </Settings>
  );
}
