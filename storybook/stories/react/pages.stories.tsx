import {
  Alert,
  AlertMark,
  Button,
  Card,
  DefinitionBar,
  DefinitionItem,
  EmptyState,
  FilterChip,
  IconButton,
  KeyValue,
  Menu,
  OptionPicker,
  PageHeader,
  RangePicker,
  type RangePreset,
  Segmented,
  Status,
  StatusLine,
  Tabs,
  type TimeRange,
  Toolbar,
  Tooltip,
} from "@afluem/react";
import { useState } from "react";
import { Ico } from "./ico.tsx";

const RANGE_PRESETS: RangePreset<"1h" | "24h" | "7d" | "14d">[] = [
  { value: "1h", label: "Last hour", range: { from: "2026-11-30 13:00", to: "2026-11-30 14:32" } },
  {
    value: "24h",
    label: "Last 24 hours",
    range: { from: "2026-11-29 14:00", to: "2026-11-30 14:32" },
  },
  {
    value: "7d",
    label: "Last 7 days",
    range: { from: "2026-11-24 00:00", to: "2026-11-30 14:32" },
  },
  {
    value: "14d",
    label: "Last 14 days",
    range: { from: "2026-11-17 00:00", to: "2026-11-30 14:32" },
  },
];

export default {
  title: "React/Pages",
  component: PageHeader,
  subcomponents: {
    Toolbar,
    Segmented,
    RangePicker,
    Tabs,
    Card,
    Alert,
    AlertMark,
    EmptyState,
    IconButton,
    Tooltip,
    DefinitionBar,
    DefinitionItem,
    OptionPicker,
    StatusLine,
  },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "What a page is made of before its content: the header with the one h1, tabs for the parts of a record, a toolbar above a list, the definition of a report, cards, a notice. Menus are parts in a namespace: `Menu.Root`, `Menu.Trigger`, `Menu.Popup`, `Menu.Item`, `Menu.RadioGroup`, `Menu.RadioItem`, `Menu.ItemText`, `Menu.Separator`.",
      },
    },
  },
};

export const Header = {
  args: {
    crumbs: "mail.example.com",
    title: "Suppressions",
    count: "1,204",
    description: "Addresses this instance will not send to.",
    mono: false,
  },
  render: (args: Parameters<typeof PageHeader>[0]) => (
    <PageHeader
      {...args}
      actions={
        <>
          <Button>Export CSV</Button>
          <Button variant="primary">
            <Ico name="plus" />
            Add address
          </Button>
        </>
      }
    />
  ),
};

export const RecordHeader = {
  parameters: {
    docs: {
      description: {
        story:
          "A record's own page: a link back to its list in place of the eyebrow, the record's name, and its state beside it.",
      },
    },
  },
  render: () => (
    <PageHeader
      back={{ label: "Domains", href: "#domains" }}
      title="example.com"
      mono
      status={<Status status="fail">Failing</Status>}
      description="Checked 14:02 UTC"
      actions={<Button>DMARC</Button>}
    />
  ),
};

function Range() {
  const [range, setRange] = useState("24h");
  return (
    <Segmented
      label="Range"
      value={range}
      onValueChange={setRange}
      options={["1h", "24h", "7d", "30d"].map((value) => ({ value, label: value }))}
    />
  );
}

export const TabsAndToolbar = {
  parameters: {
    docs: {
      description: {
        story:
          "Tabs are links, each with its own URL. A toolbar opens with a search or with the heading of its section, and ends in one control.",
      },
    },
  },
  render: () => (
    <div className="af-stack">
      <Tabs
        label="Domain"
        current="records"
        tabs={[
          { id: "records", label: "Records", href: "#records", count: 2 },
          { id: "messages", label: "Messages", href: "#messages" },
          { id: "settings", label: "Settings", href: "#settings" },
        ]}
      />
      <Toolbar end={<Range />}>
        <h2>Deliveries</h2>
      </Toolbar>
    </div>
  ),
};

export const Cards = {
  render: () => (
    <div className="af-columns">
      <Card
        title="default"
        mono
        aside={<span className="af-muted af-text-caption">2 IPs, API and SMTP</span>}
        padded
      >
        <KeyValue
          wide
          items={[
            { label: "Sent, 24h", value: "17,132", mono: true },
            { label: "Limit", value: "None", mono: true },
          ]}
        />
      </Card>
      <Card title="Nothing queued">
        <EmptyState
          icon={<Ico name="layers" />}
          title="The queue is empty."
          description="Every message from the last 24 hours was delivered or returned."
        />
      </Card>
    </div>
  ),
};

export const Alerts = {
  parameters: {
    docs: {
      description: {
        story:
          "The tone is in the brush: the glyph and the circle around the words that carry the fact, on raised paper. Only a failure interrupts a screen reader; a warning and a note wait their turn. One action at the end goes to the fix.",
      },
    },
  },
  render: () => (
    <div className="af-stack">
      <Alert
        title={
          <>
            Verification runs <AlertMark>every 10 minutes.</AlertMark>
          </>
        }
      >
        DNS changes can take up to 48 hours to reach every resolver.
      </Alert>
      <Alert
        tone="warn"
        title={
          <>
            DMARC is <AlertMark>not published</AlertMark> for mail.example.com.
          </>
        }
      >
        Large receivers apply their own policy until it is. <a href="#domains">Open the domain</a>
      </Alert>
      <Alert
        tone="fail"
        title={
          <>
            The queue is paused: the disk is <AlertMark>96% full.</AlertMark>
          </>
        }
      >
        Nothing was dropped. Free space on /var/spool, then resume the queue.
      </Alert>
      <Alert
        tone="warn"
        title="Mail is leaving, except to Microsoft 365."
        action={
          <Button size="sm" render={<a href="#queues" />}>
            Open queue
          </Button>
        }
      >
        Microsoft 365 answers 421 4.7.28 to 1 in 8 attempts since 13:22 UTC. 45 messages wait for
        it.
      </Alert>
    </div>
  ),
};

export const MenuAndTooltip = {
  parameters: {
    docs: {
      description: {
        story:
          "A row's actions open from an icon button named for the row; the one that cannot be undone goes last. A disabled button that carries its reason stays focusable.",
      },
    },
  },
  render: () => (
    <div className="af-row">
      <Menu.Root>
        <Menu.Trigger
          render={
            <IconButton label="More actions for prod-billing">
              <Ico name="more" />
            </IconButton>
          }
        />
        <Menu.Popup align="start">
          <Menu.Item>Roll key</Menu.Item>
          <Menu.Item>Edit access</Menu.Item>
          <Menu.Separator />
          <Menu.Item variant="danger">Revoke key</Menu.Item>
        </Menu.Popup>
      </Menu.Root>
      <Tooltip content="Sends one message to your own address.">
        <Button>Send test</Button>
      </Tooltip>
      <Tooltip content="You can edit, not approve. Ask Tiago Ferraz or Ana Souza." describe>
        <Button variant="primary" disabled focusableWhenDisabled>
          Approve version 3
        </Button>
      </Tooltip>
    </div>
  ),
};

const METRICS = [
  { value: "sent", label: "Sent", group: "Volume" },
  { value: "delivered", label: "Delivered", group: "Volume" },
  { value: "deferred", label: "Deferred", group: "Volume" },
  { value: "returned", label: "Returned", group: "Volume" },
  { value: "delivered_rate", label: "Delivered rate", group: "Rates", hint: "%" },
  { value: "deferred_rate", label: "Deferred rate", group: "Rates", hint: "%" },
  { value: "returned_rate", label: "Returned rate", group: "Rates", hint: "%" },
  { value: "latency_p50", label: "Time to deliver, p50", group: "Time to deliver", hint: "s" },
  { value: "latency_p95", label: "Time to deliver, p95", group: "Time to deliver", hint: "s" },
];

const PROVIDERS = [
  { value: "gmail", label: "Gmail", hint: "256,736" },
  { value: "microsoft", label: "Microsoft 365", hint: "117,417" },
  { value: "outlook", label: "Outlook.com", hint: "78,220" },
  { value: "yahoo", label: "Yahoo", hint: "72,188" },
];

function DefinitionStory({ open }: { open: "metrics" | "split" | "provider" }) {
  const [metrics, setMetrics] = useState(["sent", "delivered_rate", "returned_rate"]);
  const [split, setSplit] = useState("provider");
  const [providers, setProviders] = useState(["gmail", "yahoo"]);
  const label = (v: string) => METRICS.find((m) => m.value === v)?.label ?? v;
  return (
    <div style={{ minHeight: 440 }} className="af-stack">
      <DefinitionBar label="Report definition">
        <DefinitionItem label="Dataset" value="Deliveries" />
        <OptionPicker
          label="Metrics"
          trigger={
            <DefinitionItem
              label="Metrics"
              value={
                <>
                  {metrics.slice(0, 2).map(label).join(", ")}
                  {metrics.length > 2 ? (
                    <span className="af-count">+{metrics.length - 2}</span>
                  ) : null}
                </>
              }
            />
          }
          options={METRICS}
          value={metrics}
          onValueChange={setMetrics}
          min={1}
          defaultOpen={open === "metrics"}
        />
        <Menu.Root defaultOpen={open === "split"}>
          <Menu.Trigger
            render={
              <DefinitionItem
                label="Split by"
                value={split === "none" ? "None" : split === "provider" ? "Provider" : "Source"}
              />
            }
          />
          <Menu.Popup align="start">
            <Menu.RadioGroup value={split} onValueChange={setSplit}>
              <Menu.RadioItem value="none">None</Menu.RadioItem>
              <Menu.RadioItem value="provider">Provider</Menu.RadioItem>
              <Menu.RadioItem value="source">Source</Menu.RadioItem>
              <Menu.RadioItem value="minutes" disabled>
                <Menu.ItemText label="By 5 minutes" description="Too many points for the range" />
              </Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Root>
        <DefinitionItem label="Over time" value="Off" />
      </DefinitionBar>
      <Toolbar>
        <FilterChip
          label="Provider"
          value={
            providers.map((v) => PROVIDERS.find((p) => p.value === v)?.label).join(", ") || "any"
          }
          onRemove={() => setProviders([])}
          edit={(body) => (
            <OptionPicker
              label="Provider"
              trigger={body}
              options={PROVIDERS}
              value={providers}
              onValueChange={setProviders}
              hintLabel="Sent, last 7 days"
              footer={
                <Button size="sm" variant="ghost" onClick={() => setProviders([])}>
                  Clear
                </Button>
              }
              defaultOpen={open === "provider"}
            />
          )}
        />
      </Toolbar>
    </div>
  );
}

export const Definition = {
  parameters: {
    docs: {
      description: {
        story:
          "What a report shows, as one box of choices: each item names the choice over its value and opens a menu or a picker. The metrics picker searches and groups the metrics with their unit, and keeps the last one.",
      },
    },
  },
  render: () => <DefinitionStory open="metrics" />,
};

export const DefinitionMenu = {
  parameters: {
    docs: {
      description: {
        story:
          "A choice of one opens a menu of radio items: the chosen one in 600 with a check, an item that cannot be chosen now muted with its reason on a second line.",
      },
    },
  },
  render: () => <DefinitionStory open="split" />,
};

export const FilterPicker = {
  parameters: {
    docs: {
      description: {
        story:
          "An applied filter chip opens the values of its dimension from its body (`edit`), with how much each counts over the range, the largest first; it stays open while values are checked, and the x still removes the filter.",
      },
    },
  },
  render: () => <DefinitionStory open="provider" />,
};

function RangeStory() {
  const [value, setValue] = useState<"1h" | "24h" | "7d" | "14d" | "custom">("7d");
  const [range, setRange] = useState<TimeRange | undefined>();
  return (
    <div style={{ minHeight: 380, display: "flex", justifyContent: "flex-end", paddingRight: 32 }}>
      <RangePicker
        presets={RANGE_PRESETS}
        value={value}
        onValueChange={setValue}
        range={range}
        onRangeChange={(next) => {
          setRange(next);
          setValue("custom");
        }}
        min="2026-11-17"
        max="2026-11-30"
        defaultOpen
      />
    </div>
  );
}

export const TimeRangePicker = {
  parameters: {
    docs: {
      description: {
        story:
          "The button names the range. It opens the presets that end now beside a calendar of UTC days: a preset applies at once, and the first and last day picked apply a range of whole days, named on the button. Days without data cannot be picked.",
      },
    },
  },
  render: () => <RangeStory />,
};

export const StatusAtTheTop = {
  parameters: {
    docs: {
      description: {
        story:
          "The sentence that answers whether things work, before any number: the state's icon, the answer, and what backs it, muted.",
      },
    },
  },
  render: () => (
    <div className="af-stack">
      <StatusLine
        status="warn"
        title="Mail is leaving, except to Microsoft 365."
        detail="24 messages wait, the oldest for 4h 17m."
      />
      <StatusLine
        status="ok"
        title="Mail is leaving."
        detail="3 messages wait, the oldest for 6m."
      />
      <StatusLine
        status="fail"
        title="No mail has left for 14 minutes."
        detail="Every attempt from 203.0.113.26 fails to connect."
      />
    </div>
  ),
};

export const StickyHeader = {
  parameters: {
    docs: {
      description: {
        story:
          "With `sticky`, a thin bar keeps the title, the status and the primary action once the header scrolls away. Scroll the canvas.",
      },
    },
  },
  render: () => (
    <div className="af-stack af-stack--loose">
      <PageHeader
        sticky
        back={{ label: "Queues", href: "#queues" }}
        title="Microsoft 365"
        status={<Status status="warn">Deferring</Status>}
        description="Its part of the queue, read live."
        actions={<Button variant="primary">Retry now</Button>}
        stickyAction={
          <Button size="sm" variant="primary">
            Retry now
          </Button>
        }
      />
      <div style={{ height: 900 }} />
    </div>
  ),
};
