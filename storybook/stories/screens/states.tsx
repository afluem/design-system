import {
  Button,
  type Column,
  DataTable,
  EmptyState,
  ShortcutsProvider,
  Status,
  type StatusKind,
  ToastProvider,
  Tooltip,
  useShortcut,
  useShortcuts,
  useToast,
} from "@afluem/react";
import { type ReactNode, useEffect, useRef } from "react";
import { Ico } from "./console.tsx";

const Narrow = ({ children }: { children: ReactNode }) => (
  <div className="af-narrow">{children}</div>
);

export function NothingYetScreen() {
  return (
    <Narrow>
      <EmptyState
        icon={<Ico name="route" />}
        title="No journeys yet."
        action={
          <Button variant="primary" size="sm">
            <Ico name="chat" />
            Ask the agent
          </Button>
        }
      />
    </Narrow>
  );
}

export function NoMatchScreen() {
  return (
    <Narrow>
      <EmptyState
        icon={<Ico name="search" />}
        title={'No message matches "lena@exmaple.org".'}
        action={<Button size="sm">Clear filters</Button>}
      />
    </Narrow>
  );
}

export function LoadErrorScreen() {
  return (
    <Narrow>
      <EmptyState
        icon={<Ico name="cloudoff" />}
        title="Messages did not load."
        description={
          <>
            Nothing was changed. Reference <span className="af-mono">req_8fK2mQ</span>
          </>
        }
        action={
          <Button size="sm">
            <Ico name="refresh" />
            Retry
          </Button>
        }
      />
    </Narrow>
  );
}

export function NoAccessScreen() {
  return (
    <Narrow>
      <EmptyState
        icon={<Ico name="lock" />}
        title="Infrastructure is not part of your access."
        description="Ask an admin of Acme: Ana Souza."
      />
    </Narrow>
  );
}

type Message = { to: string; status: StatusKind; word: string; reply: string; time: string };

const MESSAGES: Message[] = [
  { to: "lena@example.org", status: "ok", word: "Delivered", reply: "250 2.0.0", time: "14:31:07" },
  { to: "ops@example.net", status: "warn", word: "Deferred", reply: "421 4.7.0", time: "14:30:52" },
  { to: "kim@example.com", status: "ok", word: "Delivered", reply: "250 2.0.0", time: "14:30:40" },
  {
    to: "joao@example.org",
    status: "fail",
    word: "Returned",
    reply: "550 5.1.1",
    time: "14:30:18",
  },
];

const COLUMNS: Column<Message>[] = [
  { id: "to", header: "Recipient", mono: true, cell: (m) => m.to },
  {
    id: "status",
    header: "Status",
    width: 110,
    cell: (m) => (
      <Status
        status={m.status}
        icon={m.word === "Deferred" ? <Ico name="clock" size={14} /> : undefined}
      >
        {m.word}
      </Status>
    ),
  },
  { id: "reply", header: "Reply", width: 100, mono: true, cell: (m) => m.reply },
  { id: "time", header: "Time", width: 90, align: "end", mono: true, cell: (m) => m.time },
];

export function PendingScreen() {
  return (
    <Narrow>
      <div data-density="dense">
        <DataTable
          label="Messages"
          columns={COLUMNS}
          rows={MESSAGES}
          rowKey={(m) => m.to}
          rowHref={(m) => `#infrastructure/messages/${m.to}`}
          pending
        />
      </div>
    </Narrow>
  );
}

export function DisabledWithReasonScreen() {
  return (
    <Narrow>
      <Tooltip
        content="You can edit, not approve. Ask Tiago Ferraz or Ana Souza."
        side="bottom"
        align="start"
        describe
        open
      >
        <Button variant="primary" disabled focusableWhenDisabled>
          <Ico name="check" />
          Approve version 3
        </Button>
      </Tooltip>
    </Narrow>
  );
}

function Approve() {
  const toast = useToast();
  const shown = useRef(false);
  const approve = () =>
    toast.add({
      title: "Approved 2 emails",
      description: "Welcome series sends them from the next contact on.",
      undo: () => toast.add({ title: "2 emails are back in review" }),
      timeout: 0,
    });
  // biome-ignore lint/correctness/useExhaustiveDependencies: the story opens with the toast already shown, once
  useEffect(() => {
    if (shown.current) return;
    shown.current = true;
    approve();
  }, []);
  return (
    <Button variant="primary" onClick={approve}>
      <Ico name="check" />
      Approve 2
    </Button>
  );
}

export function ToastWithUndoScreen() {
  return (
    <ToastProvider>
      <Narrow>
        <Approve />
      </Narrow>
    </ToastProvider>
  );
}

const KEYS: [string, string, string][] = [
  ["g h", "Go to Home", "Go to"],
  ["g r", "Go to Review", "Go to"],
  ["g m", "Go to Messages", "Go to"],
  ["g s", "Go to Settings", "Go to"],
  ["mod+k", "Command menu", "Anywhere"],
  ["c", "Ask the agent", "Journeys"],
  ["y", "Approve the selection, in Review", "Journeys"],
  ["/", "Search this page", "Lists"],
  ["j", "Next row", "Lists"],
  ["k", "Previous row", "Lists"],
];

function Key({ keys, description, group }: { keys: string; description: string; group: string }) {
  useShortcut({ keys, description, group, run: () => {} });
  return null;
}

function OpenHelp() {
  const { openHelp } = useShortcuts();
  useEffect(() => openHelp(), [openHelp]);
  return <Button onClick={openHelp}>Keyboard shortcuts</Button>;
}

export function ShortcutsDialogScreen() {
  return (
    <ShortcutsProvider defaultEnabled>
      {KEYS.map(([keys, description, group]) => (
        <Key key={keys} keys={keys} description={description} group={group} />
      ))}
      <Narrow>
        <OpenHelp />
      </Narrow>
    </ShortcutsProvider>
  );
}
