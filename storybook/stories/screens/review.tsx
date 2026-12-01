import {
  type Author,
  authorName,
  Button,
  Card,
  Composer,
  Dialog,
  EmptyState,
  Message,
  PageHeader,
  Segmented,
  Status,
  type StatusKind,
  Tooltip,
  useToast,
} from "@afluem/react";
import { type ReactNode, useState } from "react";
import { CLAUDE, CURSOR } from "./agents.tsx";
import { Console, Ico } from "./console.tsx";

type Kind = "Newsletter" | "Journey" | "Contact import";

type Proposal = {
  id: string;
  kind: Kind;
  title: string;
  href: string;
  line: string;
  by: Author;
  client: string;
  note: string;
  time: string;
  age: string;
  checks: [StatusKind, string][];
  approve?: string;
  blocked?: string;
  requested?: { by: string; time: string; comment: string };
};

const WAITING: Proposal[] = [
  {
    id: "november-product-update",
    kind: "Newsletter",
    title: "November product update",
    href: "#messaging/newsletters/november-product-update/checks",
    line: "Version 2, Product updates, 12,140 get it",
    by: CLAUDE,
    client: "Claude Code",
    note: "I set a fallback for first_name and cut the subject to 39 characters. The subdomain warning stays: adding news.example.net is yours.",
    time: "14:44",
    age: "12 min",
    checks: [
      ["ok", "20 passed"],
      ["warn", "2 warn"],
    ],
    approve: "Approve version 2",
  },
  {
    id: "trial-signups-nov",
    kind: "Contact import",
    title: "trial-signups-nov.csv",
    href: "#messaging/contacts/import/trial-signups-nov",
    line: "251 rows to Product updates and Tips",
    by: CLAUDE,
    client: "Claude Code",
    note: "232 new, 13 updated. I left out 3 invalid addresses and kept the last of 3 duplicate rows.",
    time: "14:38",
    age: "18 min",
    checks: [
      ["ok", "245 to import"],
      ["warn", "6 skipped"],
    ],
    approve: "Import 245 contacts",
  },
  {
    id: "win-back",
    kind: "Journey",
    title: "Win back",
    href: "#messaging/journeys/win-back/checks",
    line: "Version 3, Event subscription.canceled, Offers",
    by: CURSOR,
    client: "Cursor",
    note: "I did not end the No path: you did not say what happens to those who do not open.",
    time: "13:58",
    age: "58 min",
    checks: [
      ["ok", "17 passed"],
      ["fail", "1 fail"],
    ],
    blocked: "A failed check blocks turning it on.",
  },
];

const ON_AGENT: Proposal[] = [
  {
    id: "renewal-reminders",
    kind: "Journey",
    title: "Your renewal is in 7 days",
    href: "#messaging/journeys/renewal-reminders",
    line: "Renewal reminders, email 1, version 4",
    by: CLAUDE,
    client: "Claude Code",
    note: "I moved the price above the button and linked the plan page.",
    time: "10:52",
    age: "4 h",
    checks: [["ok", "14 passed"]],
    requested: {
      by: "Carla Mendes",
      time: "11:05",
      comment: "Say the price in the customer's currency, not in USD.",
    },
  },
];

function Checks({ list }: { list: [StatusKind, string][] }) {
  return (
    <span className="af-status-group">
      {list.map(([kind, text]) => (
        <Status key={text} status={kind}>
          {text}
        </Status>
      ))}
    </span>
  );
}

function ProposalCard({
  item,
  onRequest,
  onApprove,
}: {
  item: Proposal;
  onRequest: (item: Proposal) => void;
  onApprove: (item: Proposal) => void;
}) {
  const waiting = item.requested !== undefined;
  const approve = item.approve ? (
    <Button size="sm" onClick={() => onApprove(item)}>
      <Ico name="check" />
      {item.approve}
    </Button>
  ) : item.blocked ? (
    <Tooltip content={item.blocked} describe>
      <Button size="sm" disabled focusableWhenDisabled>
        <Ico name="zap" />
        Turn on
      </Button>
    </Tooltip>
  ) : null;
  return (
    <Card
      aria-label={item.title}
      title={<a href={item.href}>{item.title}</a>}
      aside={
        waiting ? (
          <Status status="warn">Changes requested, waiting for {item.client}</Status>
        ) : (
          <p>
            {item.kind}, waiting {item.age}
          </p>
        )
      }
      padded
    >
      <div className="af-stack af-stack--loose">
        <div className="af-row">
          <span className="af-muted">{item.line}</span>
          <Checks list={item.checks} />
        </div>
        <div className="af-stack af-stack--loose">
          <Message from={item.by} time={item.time}>
            <p>{item.note}</p>
          </Message>
          {item.requested ? (
            <Message from={item.requested.by} time={item.requested.time}>
              <p>{item.requested.comment}</p>
            </Message>
          ) : null}
        </div>
        {waiting ? null : (
          <div className="af-row">
            <Button size="sm" render={<a href={item.href} />}>
              Open
            </Button>
            <Button size="sm" onClick={() => onRequest(item)}>
              Request changes
            </Button>
            {approve}
          </div>
        )}
      </div>
    </Card>
  );
}

function RequestDialog({
  item,
  onClose,
  onSend,
}: {
  item: Proposal | null;
  onClose: () => void;
  onSend: (item: Proposal, comment: string) => void;
}) {
  const [text, setText] = useState("");
  const agent = item ? authorName(item.by) : "";
  return (
    <Dialog.Root
      open={item !== null}
      onOpenChange={(open) => {
        if (!open) {
          setText("");
          onClose();
        }
      }}
    >
      <Dialog.Popup wide>
        <Dialog.Body className="af-form">
          <Dialog.Title>Request changes to {item?.title}</Dialog.Title>
          <Composer
            label={`Comment for ${agent}`}
            placeholder={`What ${item?.client ?? "the agent"} should change`}
            value={text}
            onValueChange={setText}
            onSend={(comment) => {
              if (item) onSend(item, comment);
              setText("");
            }}
          />
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button>Cancel</Button>} />
          <Button
            variant="primary"
            disabled={text.trim() === ""}
            onClick={() => {
              if (item) onSend(item, text.trim());
              setText("");
            }}
          >
            Send to {item?.client}
          </Button>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

function Inbox({ initial }: { initial: "mine" | "agents" }) {
  const [show, setShow] = useState<"mine" | "agents">(initial);
  const [mine, setMine] = useState(WAITING);
  const [onAgent, setOnAgent] = useState(ON_AGENT);
  const [requesting, setRequesting] = useState<Proposal | null>(null);
  const toast = useToast();
  const list = show === "mine" ? mine : onAgent;
  let content: ReactNode = list.map((item) => (
    <ProposalCard
      key={item.id}
      item={item}
      onRequest={setRequesting}
      onApprove={(done) => {
        setMine((current) => current.filter((p) => p.id !== done.id));
        toast.add({ title: `${done.approve}: ${done.title}` });
      }}
    />
  ));
  if (list.length === 0) {
    content = <EmptyState icon={<Ico name="check" />} title="Nothing waits on you." />;
  }
  return (
    <>
      <PageHeader
        title="Review"
        count={mine.length}
        actions={
          <Segmented
            label="Show"
            value={show}
            onValueChange={setShow}
            options={[
              { value: "mine", label: `Waiting on me, ${mine.length}` },
              { value: "agents", label: `Waiting on an agent, ${onAgent.length}` },
            ]}
          />
        }
      />
      <div className="af-stack af-stack--loose">{content}</div>
      <RequestDialog
        item={requesting}
        onClose={() => setRequesting(null)}
        onSend={(item, comment) => {
          setRequesting(null);
          setMine((current) => current.filter((p) => p.id !== item.id));
          setOnAgent((current) => [
            { ...item, requested: { by: "Ana Souza", time: "14:56", comment } },
            ...current,
          ]);
          toast.add({ title: `Sent to ${authorName(item.by)}` });
        }}
      />
    </>
  );
}

export function ReviewScreen({ show = "mine" }: { show?: "mine" | "agents" } = {}) {
  return (
    <Console view="messaging" page="review">
      <Inbox initial={show} />
    </Console>
  );
}
