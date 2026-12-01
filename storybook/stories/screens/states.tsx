import {
  Button,
  type Column,
  DataTable,
  EmptyState,
  PageHeader,
  Status,
  type StatusKind,
  Tooltip,
} from "@afluem/react";
import type { ReactNode } from "react";
import { Console, Ico } from "./console.tsx";

const Messages = ({ children }: { children: ReactNode }) => (
  <Console view="infrastructure" page="messages">
    <PageHeader crumbs="Infrastructure" title="Messages" />
    {children}
  </Console>
);

export function NothingYetScreen() {
  return (
    <Console view="messaging" page="journeys">
      <PageHeader crumbs="Journeys" title="Journeys" />
      <EmptyState
        icon={<Ico name="route" />}
        title="No journeys yet."
        action={
          <Button variant="primary" size="sm" render={<a href="#settings/agents/connect" />}>
            Connect an agent
          </Button>
        }
      />
    </Console>
  );
}

export function NoMatchScreen() {
  return (
    <Messages>
      <EmptyState
        icon={<Ico name="search" />}
        title={'No message matches "lena@exmaple.org".'}
        action={<Button size="sm">Clear filters</Button>}
      />
    </Messages>
  );
}

export function LoadErrorScreen() {
  return (
    <Messages>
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
    </Messages>
  );
}

export function NoAccessScreen() {
  return (
    <Console view="messaging" page="">
      <EmptyState
        icon={<Ico name="lock" />}
        title="Infrastructure is not part of your access."
        description="Ask an admin of Acme: Ana Souza."
      />
    </Console>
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
  { id: "to", header: "Recipient", cell: (m) => m.to },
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
    <Messages>
      <DataTable
        label="Messages"
        columns={COLUMNS}
        rows={MESSAGES}
        rowKey={(m) => m.to}
        rowHref={(m) => `#infrastructure/messages/${m.to}`}
        pending
      />
    </Messages>
  );
}

export function DisabledWithReasonScreen() {
  return (
    <Console view="messaging" page="review">
      <PageHeader
        crumbs="Review"
        title="Welcome series, version 3"
        actions={
          <Tooltip
            content="You can edit, not approve. Ask Tiago Ferraz or Ana Souza."
            side="bottom"
            align="end"
            describe
            open
          >
            <Button variant="primary" disabled focusableWhenDisabled>
              <Ico name="check" />
              Approve version 3
            </Button>
          </Tooltip>
        }
      />
    </Console>
  );
}
