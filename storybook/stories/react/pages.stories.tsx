import {
  Alert,
  Button,
  Card,
  EmptyState,
  IconButton,
  KeyValue,
  Menu,
  PageHeader,
  RangePicker,
  Segmented,
  Tabs,
  type TimeRange,
  Toolbar,
  Tooltip,
} from "@afluem/react";
import { useState } from "react";
import { Ico } from "../screens/console.tsx";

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
    EmptyState,
    IconButton,
    Tooltip,
  },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "What a page is made of before its content: the header with the one h1, tabs for the parts of a record, a toolbar above a list, cards, a notice. Menus are parts in a namespace: `Menu.Root`, `Menu.Trigger`, `Menu.Popup`, `Menu.Item`, `Menu.Separator`.",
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
        story: "Only a failure interrupts a screen reader; a warning and a note wait their turn.",
      },
    },
  },
  render: () => (
    <div className="af-stack">
      <Alert title="Verification runs every 10 minutes.">
        DNS changes can take up to 48 hours to reach every resolver.
      </Alert>
      <Alert tone="warn" title="DMARC is not published for mail.example.com.">
        Large receivers apply their own policy until it is. <a href="#domains">Open the domain</a>
      </Alert>
      <Alert tone="fail" title="The queue is paused: the disk is 96% full.">
        Nothing was dropped. Free space on /var/spool, then resume the queue.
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

function RangeStory() {
  const [value, setValue] = useState<"1h" | "24h" | "7d" | "30d" | "custom">("24h");
  const [range, setRange] = useState<TimeRange | undefined>();
  return (
    <RangePicker
      presets={["1h", "24h", "7d", "30d"].map((v) => ({
        value: v as "1h" | "24h" | "7d" | "30d",
        label: v,
      }))}
      value={value}
      onValueChange={setValue}
      range={range}
      onRangeChange={(next) => {
        setRange(next);
        setValue("custom");
      }}
    />
  );
}

export const TimeRangePicker = {
  parameters: {
    docs: {
      description: {
        story:
          "Presets that end now apply at once. Custom opens a form for a fixed range in UTC, checks it, and once applied names the range on its button.",
      },
    },
  },
  render: () => <RangeStory />,
};
