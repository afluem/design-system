import {
  Alert,
  Button,
  Card,
  Checkbox,
  type CheckGroup,
  Checklist,
  CodeBlock,
  type Column,
  CopyButton,
  DataTable,
  Dialog,
  EmptyState,
  Field,
  Input,
  ItemList,
  KeyValue,
  LiveState,
  Metric,
  Metrics,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  RadioGroup,
  ShareBar,
  Status,
  type StatusKind,
  Tabs,
  Tag,
  Timeline,
  type TimelineItem,
  useShortcut,
  useToast,
} from "@afluem/react";
import { type ReactNode, useEffect, useState } from "react";
import { Console, Ico, Settings } from "./console.tsx";

const mono = (text: ReactNode) => <span className="af-mono">{text}</span>;
const muted = (text: ReactNode) => <span className="af-muted">{text}</span>;

export const ACCOUNT = "123456789012";
const ROLE_ARN = "arn:aws:iam::123456789012:role/afluem-observe";
const INSTANCE_ROLE = "arn:aws:iam::123456789012:role/afluem-instance";
const PRINCIPAL = "arn:aws:iam::111122223333:role/afluem";
const EXTERNAL_ID = "afl-ext-4c1d9e7a2b6f";
const QUEUE_URL = "https://sqs.us-east-1.amazonaws.com/123456789012/afluem-ses-events";
const CONNECTION = `Amazon SES, ${ACCOUNT}`;
const DETAIL_HREF = `#settings/providers/aws-${ACCOUNT}`;
const CONNECT_HREF = "#settings/providers/connect";

const OBSERVE_ACTIONS = [
  "ses:GetAccount",
  "ses:ListEmailIdentities",
  "ses:GetEmailIdentity",
  "ses:ListConfigurationSets",
  "ses:GetConfigurationSet",
  "ses:GetConfigurationSetEventDestinations",
];

const TRUST_HCL = `resource "aws_iam_role" "afluem" {
  name = "afluem-observe"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { AWS = "${PRINCIPAL}" }
      Action    = "sts:AssumeRole"
      Condition = { StringEquals = { "sts:ExternalId" = "${EXTERNAL_ID}" } }
    }]
  })
}

`;

const POLICY_HCL = (role: string) => `resource "aws_iam_role_policy" "afluem_observe" {
  name = "afluem-observe"
  role = ${role}
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "AccountAndIdentities"
        Effect = "Allow"
        Action = [
${OBSERVE_ACTIONS.map((a) => `          "${a}",`).join("\n")}
        ]
        Resource = "*"
      },
      {
        Sid      = "Reputation"
        Effect   = "Allow"
        Action   = ["cloudwatch:GetMetricData"]
        Resource = "*"
      },
      {
        Sid      = "HostedZones"
        Effect   = "Allow"
        Action   = ["route53:ListHostedZonesByName"]
        Resource = "*"
      },
    ]
  })
}
`;

const ACCESS_HCL = {
  role: `${TRUST_HCL}${POLICY_HCL("aws_iam_role.afluem.id")}
output "afluem_role_arn" {
  value = aws_iam_role.afluem.arn
}
`,
  instance: POLICY_HCL('"afluem-instance"'),
};

const TRUST_JSON = `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "AWS": "${PRINCIPAL}" },
      "Action": "sts:AssumeRole",
      "Condition": { "StringEquals": { "sts:ExternalId": "${EXTERNAL_ID}" } }
    }
  ]
}`;

const POLICY_JSON = `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AccountAndIdentities",
      "Effect": "Allow",
      "Action": [
${OBSERVE_ACTIONS.map((a) => `        "${a}"`).join(",\n")}
      ],
      "Resource": "*"
    },
    {
      "Sid": "Reputation",
      "Effect": "Allow",
      "Action": ["cloudwatch:GetMetricData"],
      "Resource": "*"
    },
    {
      "Sid": "HostedZones",
      "Effect": "Allow",
      "Action": ["route53:ListHostedZonesByName"],
      "Resource": "*"
    }
  ]
}`;

const TEMPLATE_URL = "https://s3.us-east-1.amazonaws.com/afluem-templates/observe/v1/observe.yaml";
const QUICK_CREATE = `https://us-east-1.console.aws.amazon.com/cloudformation/home?region=us-east-1#/stacks/create/review?templateURL=${TEMPLATE_URL}&stackName=afluem-observe&param_ExternalId=${EXTERNAL_ID}&param_AfluemPrincipal=${PRINCIPAL}`;

const EVENT_TYPES = [
  "SEND",
  "REJECT",
  "BOUNCE",
  "COMPLAINT",
  "DELIVERY",
  "OPEN",
  "CLICK",
  "RENDERING_FAILURE",
  "DELIVERY_DELAY",
  "SUBSCRIPTION",
];

const QUEUE_HCL = `resource "aws_sqs_queue" "afluem_events" {
  name                      = "afluem-ses-events"
  message_retention_seconds = 1209600
  sqs_managed_sse_enabled   = true
}

`;

const READ_HCL = `resource "aws_iam_role_policy" "afluem_events" {
  name = "afluem-events"
  role = aws_iam_role.afluem.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = ["sqs:ReceiveMessage", "sqs:DeleteMessage", "sqs:GetQueueAttributes"]
      Resource = aws_sqs_queue.afluem_events.arn
    }]
  })
}
`;

const DESTINATION_HCL = (
  block: string,
) => `resource "aws_sesv2_configuration_set_event_destination" "afluem" {
  for_each               = toset(["prod-transactional", "prod-marketing"])
  configuration_set_name = each.key
  event_destination_name = "afluem"

  event_destination {
    enabled = true
    matching_event_types = [
      "SEND", "REJECT", "BOUNCE", "COMPLAINT", "DELIVERY",
      "OPEN", "CLICK", "RENDERING_FAILURE", "DELIVERY_DELAY", "SUBSCRIPTION",
    ]
${block}
  }
}

`;

const STREAM_HCL = {
  sns: `${QUEUE_HCL}resource "aws_sns_topic" "afluem_events" {
  name = "afluem-ses-events"
}

resource "aws_sns_topic_policy" "afluem_events" {
  arn = aws_sns_topic.afluem_events.arn
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "ses.amazonaws.com" }
      Action    = "sns:Publish"
      Resource  = aws_sns_topic.afluem_events.arn
      Condition = { StringEquals = { "AWS:SourceAccount" = "${ACCOUNT}" } }
    }]
  })
}

resource "aws_sns_topic_subscription" "afluem_events" {
  topic_arn            = aws_sns_topic.afluem_events.arn
  protocol             = "sqs"
  endpoint             = aws_sqs_queue.afluem_events.arn
  raw_message_delivery = true
}

resource "aws_sqs_queue_policy" "afluem_events" {
  queue_url = aws_sqs_queue.afluem_events.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "sns.amazonaws.com" }
      Action    = "sqs:SendMessage"
      Resource  = aws_sqs_queue.afluem_events.arn
      Condition = { ArnEquals = { "aws:SourceArn" = aws_sns_topic.afluem_events.arn } }
    }]
  })
}

${DESTINATION_HCL(`    sns_destination {
      topic_arn = aws_sns_topic.afluem_events.arn
    }`)}${READ_HCL}`,
  eventbridge: `${QUEUE_HCL}data "aws_cloudwatch_event_bus" "default" {
  name = "default"
}

resource "aws_cloudwatch_event_rule" "afluem_events" {
  name           = "afluem-ses-events"
  event_bus_name = data.aws_cloudwatch_event_bus.default.name
  event_pattern  = jsonencode({ source = ["aws.ses"] })
}

resource "aws_cloudwatch_event_target" "afluem_events" {
  rule = aws_cloudwatch_event_rule.afluem_events.name
  arn  = aws_sqs_queue.afluem_events.arn
}

resource "aws_sqs_queue_policy" "afluem_events" {
  queue_url = aws_sqs_queue.afluem_events.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Service = "events.amazonaws.com" }
      Action    = "sqs:SendMessage"
      Resource  = aws_sqs_queue.afluem_events.arn
      Condition = { ArnEquals = { "aws:SourceArn" = aws_cloudwatch_event_rule.afluem_events.arn } }
    }]
  })
}

${DESTINATION_HCL(`    event_bridge_destination {
      event_bus_arn = data.aws_cloudwatch_event_bus.default.arn
    }`)}${READ_HCL}`,
};

const SIMULATOR = `aws sesv2 send-email \\
  --region us-east-1 \\
  --from-email-address ops@example.com \\
  --destination ToAddresses=success@simulator.amazonses.com \\
  --content 'Simple={Subject={Data=Afluem},Body={Text={Data=First event}}}' \\
  --configuration-set-name prod-transactional`;

type Permission = {
  action: string;
  capability: string;
  resource: string;
  level: string;
};

const PERMISSIONS: Permission[] = [
  { action: "ses:GetAccount", capability: "Account health", resource: "*", level: "Read" },
  {
    action: "ses:ListEmailIdentities",
    capability: "Identities",
    resource: "*",
    level: "List",
  },
  { action: "ses:GetEmailIdentity", capability: "Identities", resource: "*", level: "Read" },
  {
    action: "ses:ListConfigurationSets",
    capability: "Configuration sets",
    resource: "*",
    level: "List",
  },
  {
    action: "ses:GetConfigurationSet",
    capability: "Configuration sets",
    resource: "*",
    level: "Read",
  },
  {
    action: "ses:GetConfigurationSetEventDestinations",
    capability: "Configuration sets",
    resource: "*",
    level: "Read",
  },
  {
    action: "cloudwatch:GetMetricData",
    capability: "Reputation",
    resource: "*",
    level: "Read",
  },
  {
    action: "route53:ListHostedZonesByName",
    capability: "Hosted zones, optional",
    resource: "*",
    level: "List",
  },
  {
    action: "sqs:ReceiveMessage",
    capability: "Event stream",
    resource: "afluem-ses-events",
    level: "Read",
  },
  {
    action: "sqs:DeleteMessage",
    capability: "Event stream",
    resource: "afluem-ses-events",
    level: "Write",
  },
  {
    action: "sqs:GetQueueAttributes",
    capability: "Event stream",
    resource: "afluem-ses-events",
    level: "Read",
  },
];

const PERMISSION_COLUMNS: Column<Permission>[] = [
  {
    id: "action",
    header: "Action",
    mono: true,
    cell: (p) => p.action,
    detail: (p) => p.capability,
  },
  { id: "resource", header: "Resource", width: 160, mono: true, cell: (p) => p.resource },
  { id: "level", header: "Access", width: 110, cell: (p) => muted(p.level) },
];

function CopyValue({ label, value }: { label: string; value: string }) {
  return (
    <>
      <dt>{label}</dt>
      <dd>
        <code>{value}</code>
        <CopyButton value={value} label={`Copy ${label}`} />
      </dd>
    </>
  );
}

type Step = "access" | "verify" | "discovery" | "stream" | "waiting" | "arriving";
type Access = "terraform" | "cloudformation" | "manual";
type Credentials = "role" | "instance";

const ACCESS_TABS: { id: Access; label: string }[] = [
  { id: "terraform", label: "Terraform" },
  { id: "cloudformation", label: "CloudFormation" },
  { id: "manual", label: "Manual" },
];

function useAccessTab(): Access {
  const [tab, setTab] = useState<Access>("terraform");
  useEffect(() => {
    const read = () => {
      const id = new URLSearchParams(window.location.hash.split("?")[1] ?? "").get("access");
      if (ACCESS_TABS.some((t) => t.id === id)) setTab(id as Access);
    };
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  return tab;
}

function AccessSteps({ tab, credentials }: { tab: Access; credentials: Credentials }) {
  if (tab === "terraform") {
    return <CodeBlock title="afluem.tf" code={ACCESS_HCL[credentials]} />;
  }
  if (tab === "cloudformation") {
    return (
      <div className="af-stack">
        <KeyValue
          wide
          items={[
            { label: "Stack name", value: "afluem-observe", mono: true },
            { label: "Template", value: "observe.yaml, v1", mono: true },
            { label: "Parameters", value: "ExternalId, AfluemPrincipal", mono: true },
            { label: "Output", value: "RoleArn", mono: true },
          ]}
        />
        <CodeBlock title="Quick-create link" code={QUICK_CREATE} />
        <div className="af-row">
          <Button render={<a href={QUICK_CREATE} target="_blank" rel="noreferrer" />}>
            <Ico name="up" />
            Open in CloudFormation
          </Button>
        </div>
      </div>
    );
  }
  return (
    <div className="af-stack">
      {credentials === "role" ? <CodeBlock title="trust-policy.json" code={TRUST_JSON} /> : null}
      <CodeBlock title="permissions-policy.json" code={POLICY_JSON} />
    </div>
  );
}

const ORDER: Step[] = ["access", "verify", "discovery", "stream", "waiting", "arriving"];

function progress(step: Step): TimelineItem[] {
  const at = ORDER.indexOf(step);
  const state = (from: number, to: number): TimelineItem["status"] =>
    at > to ? "ok" : at >= from ? "waiting" : "pending";
  return [
    { id: "provider", status: "ok", title: "Provider and mode", detail: "Amazon SES, Observe" },
    {
      id: "access",
      status: step === "verify" ? "fail" : state(0, 1),
      title: "Access",
      detail: step === "verify" ? "1 permission denied" : at > 1 ? "Role verified" : undefined,
    },
    {
      id: "discovery",
      status: state(2, 2),
      title: "Discovery",
      detail: at > 2 ? "5 identities, 3 configuration sets" : undefined,
    },
    {
      id: "stream",
      status: state(3, 3),
      title: "Event stream",
      detail: at > 3 ? "SNS to afluem-ses-events" : undefined,
    },
    {
      id: "first",
      status: step === "arriving" ? "ok" : step === "waiting" ? "waiting" : "pending",
      title: "First event",
      detail: step === "arriving" ? "DELIVERY, 14:32:04 UTC" : undefined,
      time: step === "waiting" ? "Polling" : undefined,
    },
  ];
}

const VERIFY_CHECKS = (fixed: boolean): CheckGroup[] => [
  {
    id: "role",
    title: "Role",
    checks: [
      {
        id: "assume",
        status: "ok",
        title: "Assumed afluem-observe with the external ID",
        value: mono("sts:AssumeRole"),
      },
      {
        id: "refused",
        status: "ok",
        title: "Refused without the external ID",
        value: mono("AccessDenied"),
      },
    ],
  },
  {
    id: "ses",
    title: "Amazon SES",
    checks: OBSERVE_ACTIONS.map((action) => ({
      id: action,
      status: "ok" as const,
      title: mono(action),
      value: muted("us-east-1, eu-west-1"),
    })),
  },
  {
    id: "reputation",
    title: "Reputation",
    checks: [
      fixed
        ? { id: "metrics", status: "ok", title: mono("cloudwatch:GetMetricData") }
        : {
            id: "metrics",
            status: "fail",
            title: <>{mono("cloudwatch:GetMetricData")} is denied</>,
            detail:
              "AccessDenied for assumed-role/afluem-observe. Bounce and complaint rates will not show. Add the Reputation statement to afluem-observe, then verify again.",
            value: mono("403"),
          },
    ],
  },
  {
    id: "zones",
    title: "Hosted zones",
    checks: [
      {
        id: "zones",
        status: "ok",
        title: mono("route53:ListHostedZonesByName"),
        value: muted("2 zones"),
      },
    ],
  },
];

type Region = {
  region: string;
  production: boolean;
  sent: number;
  quota: number;
  rate: number;
  bounce: number;
  complaint: number;
  lag: string;
  last: string;
};

const REGIONS: Region[] = [
  {
    region: "us-east-1",
    production: true,
    sent: 16432,
    quota: 100000,
    rate: 50,
    bounce: 1.2,
    complaint: 0.04,
    lag: "2 s",
    last: "14:32:04",
  },
  {
    region: "eu-west-1",
    production: false,
    sent: 38,
    quota: 200,
    rate: 1,
    bounce: 0,
    complaint: 0,
    lag: "0 s",
    last: "13:58:41",
  },
];

const n = (value: number) => value.toLocaleString("en-US");

const access = (r: Region) =>
  r.production ? <Status status="ok">Production</Status> : <Status status="warn">Sandbox</Status>;

const QUOTA: Column<Region> = {
  id: "quota",
  header: "Sent, 24h",
  cell: (r) => (
    <ShareBar value={r.sent / r.quota} tone={r.sent / r.quota > 0.85 ? "warn" : "neutral"}>
      {`${Math.round((r.sent / r.quota) * 100)}%`}
    </ShareBar>
  ),
  detail: (r) => mono(`${n(r.sent)} of ${n(r.quota)}, ${r.rate}/s`),
};

const BOUNCE: Column<Region> = {
  id: "bounce",
  header: "Bounce, 5%",
  width: 125,
  cell: (r) => (
    <ShareBar value={r.bounce / 10} threshold={0.5} tone={r.bounce >= 5 ? "warn" : "neutral"}>
      {`${r.bounce.toFixed(1)}%`}
    </ShareBar>
  ),
};

const COMPLAINT: Column<Region> = {
  id: "complaint",
  header: "Complaint, 0.1%",
  width: 135,
  cell: (r) => (
    <ShareBar
      value={r.complaint / 0.5}
      threshold={0.2}
      tone={r.complaint >= 0.1 ? "warn" : "neutral"}
    >
      {`${r.complaint.toFixed(2)}%`}
    </ShareBar>
  ),
};

/** The account health of each region: quota and max rate, and the two rates SES reviews an account on. */
export const REGION_HEALTH: Column<Region>[] = [
  { id: "region", header: "Region", width: 120, mono: true, cell: (r) => r.region, detail: access },
  QUOTA,
  BOUNCE,
  COMPLAINT,
];

export { REGIONS };

type Identity = {
  id: string;
  name: string;
  kind: string;
  region: string;
  status: StatusKind;
  word: string;
  set: string | null;
};

const IDENTITIES: Identity[] = [
  {
    id: "1",
    name: "example.com",
    kind: "Domain",
    region: "us-east-1",
    status: "ok",
    word: "Verified",
    set: "prod-transactional",
  },
  {
    id: "2",
    name: "news.example.net",
    kind: "Domain",
    region: "us-east-1",
    status: "ok",
    word: "Verified",
    set: "prod-marketing",
  },
  {
    id: "3",
    name: "billing@example.com",
    kind: "Email address",
    region: "us-east-1",
    status: "ok",
    word: "Verified",
    set: null,
  },
  {
    id: "4",
    name: "example.com",
    kind: "Domain",
    region: "eu-west-1",
    status: "ok",
    word: "Verified",
    set: "staging",
  },
  {
    id: "5",
    name: "example.org",
    kind: "Domain",
    region: "eu-west-1",
    status: "info",
    word: "Pending",
    set: null,
  },
];

const IDENTITY_COLUMNS: Column<Identity>[] = [
  { id: "name", header: "Identity", mono: true, cell: (i) => i.name, detail: (i) => i.kind },
  { id: "region", header: "Region", width: 100, mono: true, cell: (i) => i.region },
  {
    id: "status",
    header: "Status",
    width: 110,
    cell: (i) => <Status status={i.status}>{i.word}</Status>,
  },
  {
    id: "set",
    header: "Default configuration set",
    width: 190,
    cell: (i) =>
      i.set ? mono(i.set) : i.status === "ok" ? <Status status="warn">None</Status> : muted("-"),
  },
];

type ConfigSet = { name: string; region: string; identities: number; destinations: string };

const SETS: ConfigSet[] = [
  {
    name: "prod-transactional",
    region: "us-east-1",
    identities: 1,
    destinations: "SNS ses-events-legacy",
  },
  { name: "prod-marketing", region: "us-east-1", identities: 1, destinations: "None" },
  { name: "staging", region: "eu-west-1", identities: 1, destinations: "CloudWatch" },
];

const SET_COLUMNS: Column<ConfigSet>[] = [
  { id: "name", header: "Configuration set", mono: true, cell: (s) => s.name },
  { id: "region", header: "Region", width: 100, mono: true, cell: (s) => s.region },
  {
    id: "identities",
    header: "Default for",
    width: 110,
    align: "end",
    mono: true,
    cell: (s) => s.identities,
  },
  { id: "destinations", header: "Event destinations", width: 200, cell: (s) => s.destinations },
];

type Event = {
  id: string;
  time: string;
  type: string;
  status: StatusKind;
  word: string;
  to: string;
  identity: string;
  set: string;
};

const EVENTS: Event[] = [
  {
    id: "1",
    time: "14:32:04",
    type: "DELIVERY",
    status: "ok",
    word: "Delivered",
    to: "success@simulator.amazonses.com",
    identity: "example.com",
    set: "prod-transactional",
  },
  {
    id: "2",
    time: "14:32:04",
    type: "DELIVERY",
    status: "ok",
    word: "Delivered",
    to: "l***@example.org",
    identity: "example.com",
    set: "prod-transactional",
  },
  {
    id: "3",
    time: "14:32:03",
    type: "BOUNCE",
    status: "fail",
    word: "Returned",
    to: "n***@example.net",
    identity: "news.example.net",
    set: "prod-marketing",
  },
  {
    id: "4",
    time: "14:32:03",
    type: "DELIVERY_DELAY",
    status: "warn",
    word: "Deferred",
    to: "r***@example.org",
    identity: "example.com",
    set: "prod-transactional",
  },
  {
    id: "5",
    time: "14:32:02",
    type: "SEND",
    status: "info",
    word: "Sent",
    to: "m***@example.com",
    identity: "news.example.net",
    set: "prod-marketing",
  },
];

const EVENT_COLUMNS: Column<Event>[] = [
  { id: "time", header: "Time, UTC", width: 85, mono: true, cell: (e) => e.time },
  { id: "type", header: "Event", width: 130, mono: true, cell: (e) => e.type },
  {
    id: "status",
    header: "Status",
    width: 105,
    cell: (e) => (
      <Status
        status={e.status}
        icon={e.word === "Deferred" ? <Ico name="clock" size={14} /> : undefined}
      >
        {e.word}
      </Status>
    ),
  },
  { id: "to", header: "To", mono: true, cell: (e) => e.to },
  { id: "set", header: "Configuration set", width: 155, mono: true, cell: (e) => e.set },
];

function ProviderAndMode() {
  const [provider, setProvider] = useState<"ses" | "smtp">("ses");
  const [mode, setMode] = useState<"observe" | "send">("observe");
  return (
    <Card title="Provider" padded>
      <div className="af-columns">
        <RadioGroup
          label="Provider"
          value={provider}
          onValueChange={setProvider}
          options={[
            { value: "ses", label: "Amazon SES", hint: "Observe and send" },
            { value: "smtp", label: "Generic SMTP", hint: "Send only" },
          ]}
        />
        <RadioGroup
          label="Mode"
          value={mode}
          onValueChange={setMode}
          options={[
            { value: "observe", label: "Observe", hint: "Reads events and account health" },
            {
              value: "send",
              label: "Send through Afluem",
              hint: "After Observe passes its checks",
              disabled: true,
            },
          ]}
        />
      </div>
    </Card>
  );
}

function AccessStep({ onVerify }: { onVerify: () => void }) {
  const tab = useAccessTab();
  const [credentials, setCredentials] = useState<Credentials>("role");
  const label = ACCESS_TABS.find((t) => t.id === tab)?.label ?? "";
  return (
    <>
      <ProviderAndMode />
      <Card title="Access">
        <div className="af-card-body af-stack af-stack--loose">
          <RadioGroup
            label="Credentials"
            value={credentials}
            onValueChange={setCredentials}
            options={[
              { value: "role", label: "Assume a role", hint: "With an external ID" },
              {
                value: "instance",
                label: "This instance's role",
                hint: mono(INSTANCE_ROLE.split(":").pop()),
              },
            ]}
          />
          {credentials === "role" ? (
            <dl className="af-kv af-kv--wide">
              <CopyValue label="Principal" value={PRINCIPAL} />
              <CopyValue label="External ID" value={EXTERNAL_ID} />
            </dl>
          ) : null}
          <Tabs
            label="Create the access with"
            current={tab}
            tabs={ACCESS_TABS.map((t) => ({
              id: t.id,
              label: t.label,
              href: `${CONNECT_HREF}?access=${t.id}`,
            }))}
          />
          <section className="af-stack" aria-label={label}>
            <AccessSteps tab={tab} credentials={credentials} />
          </section>
        </div>
      </Card>
      <Card title="What Observe reads" aside={<p>Read-only in SES</p>}>
        <DataTable
          bare
          label="Permissions"
          columns={PERMISSION_COLUMNS}
          rows={[
            ...PERMISSIONS,
            {
              action: "ses:Send*, Create*, Put*, Delete*",
              capability: "Send or change",
              resource: "-",
              level: "Not granted",
            },
          ]}
          rowKey={(p) => p.action}
        />
      </Card>
      <Card title="Role" padded>
        <form
          className="af-form"
          onSubmit={(event) => {
            event.preventDefault();
            onVerify();
          }}
        >
          {credentials === "role" ? (
            <Field label="Role ARN" required>
              <Input mono name="role" defaultValue={ROLE_ARN} />
            </Field>
          ) : null}
          <Field label="Regions" required>
            <Input mono name="regions" defaultValue="us-east-1, eu-west-1" />
          </Field>
          <div className="af-row">
            <Button type="submit" variant="primary">
              Verify access
            </Button>
          </div>
        </form>
      </Card>
    </>
  );
}

function DiscoveryStep({ onContinue }: { onContinue: () => void }) {
  return (
    <>
      <Card title="Account" aside={<p>GetAccount</p>}>
        <DataTable
          bare
          label="Account by region"
          columns={REGION_HEALTH}
          rows={REGIONS}
          rowKey={(r) => r.region}
        />
      </Card>
      <Alert tone="warn" title="billing@example.com sends without a configuration set.">
        Its events cannot reach Afluem until it has a default configuration set.
      </Alert>
      <Card title="Identities" aside={<span className="af-count">5</span>}>
        <DataTable
          bare
          label="Identities"
          columns={IDENTITY_COLUMNS}
          rows={IDENTITIES}
          rowKey={(i) => i.id}
        />
      </Card>
      <Card title="Configuration sets" aside={<span className="af-count">3</span>}>
        <DataTable
          bare
          label="Configuration sets"
          columns={SET_COLUMNS}
          rows={SETS}
          rowKey={(s) => s.name}
        />
      </Card>
      <div className="af-row">
        <Button variant="primary" onClick={onContinue}>
          Continue to the event stream
        </Button>
      </div>
    </>
  );
}

function StreamStep({ onConnect }: { onConnect: () => void }) {
  const [route, setRoute] = useState<"sns" | "eventbridge">("sns");
  const [sets, setSets] = useState<Record<string, boolean>>({
    "prod-transactional": true,
    "prod-marketing": true,
    staging: false,
  });
  return (
    <>
      <Card title="Route" padded>
        <div className="af-columns">
          <RadioGroup
            label="Route"
            value={route}
            onValueChange={setRoute}
            options={[
              { value: "sns", label: "SNS topic to SQS queue", hint: mono("SES -> SNS -> SQS") },
              {
                value: "eventbridge",
                label: "EventBridge to SQS queue",
                hint: mono("SES -> default bus -> rule -> SQS"),
              },
            ]}
          />
          <fieldset className="af-choices">
            <legend className="af-field-label">Configuration sets</legend>
            {SETS.map((s) => (
              <Checkbox
                key={s.name}
                label={mono(s.name)}
                hint={s.region}
                checked={sets[s.name] ?? false}
                onChange={(event) => setSets({ ...sets, [s.name]: event.target.checked })}
              />
            ))}
          </fieldset>
        </div>
      </Card>
      <Card
        title="Event types"
        aside={<span className="af-count">{EVENT_TYPES.length}</span>}
        padded
      >
        <div className="af-row">
          {EVENT_TYPES.map((type) => (
            <Tag key={type}>{type}</Tag>
          ))}
        </div>
      </Card>
      <CodeBlock title="afluem-events.tf" code={STREAM_HCL[route]} />
      <Card title="Queue" padded>
        <form
          className="af-form"
          onSubmit={(event) => {
            event.preventDefault();
            onConnect();
          }}
        >
          <Field label="Queue URL" required>
            <Input mono name="queue" defaultValue={QUEUE_URL} />
          </Field>
          <div className="af-row">
            <Button type="submit" variant="primary">
              Connect the event stream
            </Button>
          </div>
        </form>
      </Card>
    </>
  );
}

function WaitingStep() {
  return (
    <>
      <Card title="Event stream" aside={<LiveState state="live" at="14:31:52" />} padded>
        <KeyValue
          wide
          items={[
            { label: "Queue", value: "afluem-ses-events", mono: true },
            { label: "Route", value: "SNS, raw delivery" },
            { label: "Sets", value: "prod-transactional, prod-marketing", mono: true },
            { label: "In queue", value: "0", mono: true },
            { label: "Last poll", value: "14:31:52 UTC", mono: true },
          ]}
        />
      </Card>
      <CodeBlock title="Send one through the mailbox simulator" code={SIMULATOR} />
    </>
  );
}

function ArrivingStep() {
  return (
    <>
      <Metrics>
        <Metric icon={<Ico name="inbox" />} label="Events, 5m" value="1,284" detail="5 types" />
        <Metric
          icon={<Ico name="clock" />}
          label="Queue lag"
          value="2"
          unit="s"
          detail="12 in queue"
        />
        <Metric
          icon={<Ico name="ok" />}
          label="Delivered"
          value="98.4"
          unit="%"
          detail="since 14:27"
        />
        <Metric
          icon={<Ico name="fail" />}
          label="Returned"
          value="0.9"
          unit="%"
          detail="since 14:27"
        />
      </Metrics>
      <Card title="First events" aside={<LiveState state="live" at="14:32:05" />}>
        <DataTable
          bare
          label="First events"
          columns={EVENT_COLUMNS}
          rows={EVENTS}
          rowKey={(e) => e.id}
        />
      </Card>
      <div className="af-row">
        <Button variant="primary" render={<a href="#infrastructure/overview" />}>
          Open Overview
        </Button>
      </div>
    </>
  );
}

/** Connect a provider: one page from the provider to the first event, its progress in the panel. */
export function ConnectProviderScreen({ step: initial = "access" }: { step?: Step } = {}) {
  const [step, setStep] = useState<Step>(initial);
  const [fixed, setFixed] = useState(false);
  const go = (next: Step) => {
    setStep(next);
    window.scrollTo(0, 0);
  };
  return (
    <Settings page="providers">
      <PageHeader crumbs="Providers" title="Connect a provider" />
      <div className="af-split">
        <div className="af-stack af-stack--loose">
          {step === "access" ? <AccessStep onVerify={() => go("verify")} /> : null}
          {step === "verify" ? (
            <Checklist
              label="Access check"
              groups={VERIFY_CHECKS(fixed)}
              meta={`${ROLE_ARN}, checked 14:31 UTC`}
              action={
                <Button
                  size="sm"
                  variant={fixed ? "secondary" : "primary"}
                  onClick={() => {
                    if (fixed) go("discovery");
                    else setFixed(true);
                  }}
                >
                  {fixed ? "Continue to discovery" : "Verify again"}
                </Button>
              }
            />
          ) : null}
          {step === "discovery" ? <DiscoveryStep onContinue={() => go("stream")} /> : null}
          {step === "stream" ? <StreamStep onConnect={() => go("waiting")} /> : null}
          {step === "waiting" ? <WaitingStep /> : null}
          {step === "arriving" ? <ArrivingStep /> : null}
        </div>
        <Panel label="Connection">
          <PanelSection title="Progress">
            <Timeline flush items={progress(step)} />
          </PanelSection>
          <PanelSection title="Connection">
            <PanelRow label="Provider">Amazon SES</PanelRow>
            <PanelRow label="Mode">Observe</PanelRow>
            <PanelRow label="Sends">{muted("Nothing")}</PanelRow>
            {ORDER.indexOf(step) > 0 ? <PanelRow label="Account">{mono(ACCOUNT)}</PanelRow> : null}
          </PanelSection>
          {step === "waiting" ? (
            <PanelSection title="Waiting">
              <PanelRow label="First event">
                <Status status="info">Not yet</Status>
              </PanelRow>
            </PanelSection>
          ) : null}
        </Panel>
      </div>
    </Settings>
  );
}

type Connection = Region & { provider: string; mode: string };

const CONNECTION_COLUMNS: Column<Connection>[] = [
  {
    id: "provider",
    header: "Provider",
    cell: (c) => c.provider,
    detail: () => mono(ACCOUNT),
  },
  { id: "region", header: "Region", width: 110, mono: true, cell: (c) => c.region },
  { id: "mode", header: "Mode", width: 100, cell: (c) => c.mode },
  { id: "access", header: "Account", width: 120, cell: access },
  { id: "health", header: "Health", width: 100, cell: () => <Status status="ok">Ok</Status> },
  { id: "lag", header: "Queue lag", width: 100, align: "end", mono: true, cell: (c) => c.lag },
  {
    id: "last",
    header: "Last event, UTC",
    width: 140,
    align: "end",
    mono: true,
    cell: (c) => c.last,
  },
];

function Providers() {
  useShortcut({
    keys: "c",
    description: "Connect a provider",
    group: "Providers",
    run: () => {
      window.location.hash = CONNECT_HREF;
    },
  });
  return (
    <>
      <PageHeader
        crumbs="Settings"
        title="Providers"
        actions={
          <Button variant="primary" render={<a href={CONNECT_HREF} />}>
            <Ico name="plus" />
            Connect a provider
          </Button>
        }
      />
      <DataTable
        label="Provider connections"
        columns={CONNECTION_COLUMNS}
        rows={REGIONS.map((r) => ({ ...r, provider: "Amazon SES", mode: "Observe" }))}
        rowKey={(c) => c.region}
        rowHref={() => DETAIL_HREF}
        rowNavigation
      />
      <Card title="Account health" aside={<p>Amazon SES, now</p>}>
        <DataTable
          bare
          label="Account health by region"
          columns={REGION_HEALTH}
          rows={REGIONS}
          rowKey={(r) => r.region}
        />
      </Card>
    </>
  );
}

/** Settings, Providers: every provider connection with its mode, regions and health. */
export function ProvidersScreen() {
  return (
    <Settings page="providers">
      <Providers />
    </Settings>
  );
}

const CHECK_HISTORY: TimelineItem[] = [
  {
    id: "first",
    status: "ok",
    title: "Assumed with the external ID, refused without it",
    time: "11-30 14:16",
  },
  {
    id: "denied",
    status: "fail",
    title: "cloudwatch:GetMetricData denied",
    detail: "Bounce and complaint rates did not show.",
    time: "11-30 14:18",
  },
  { id: "added", status: "ok", title: "11 of 11 passed", time: "11-30 14:24" },
  { id: "now", status: "ok", title: "11 of 11 passed", time: "14:30" },
];

function DisconnectDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const toast = useToast();
  const [typed, setTyped] = useState("");
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setTyped("");
      }}
    >
      <Dialog.Popup>
        <Dialog.Body className="af-form">
          <Dialog.Title>Disconnect {CONNECTION}?</Dialog.Title>
          <Dialog.Description>
            Afluem stops reading its events and account health at once. Nothing changes in AWS: the
            role, the queue and the event destinations stay until you remove them.
          </Dialog.Description>
          <Field label={`Type ${ACCOUNT} to confirm`}>
            <Input mono value={typed} onChange={(event) => setTyped(event.target.value)} />
          </Field>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button>Cancel</Button>} />
          <Button
            variant="danger"
            disabled={typed !== ACCOUNT}
            onClick={() => {
              onOpenChange(false);
              setTyped("");
              toast.add({ title: `Disconnected ${CONNECTION}` });
            }}
          >
            Disconnect
          </Button>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  );
}

const SEND_CHANGES = [
  {
    id: "grant",
    lead: <Ico name="key" />,
    title: (
      <>
        Grants {mono("ses:SendEmail")} and {mono("ses:SendRawEmail")}
      </>
    ),
    detail: "On identity/example.com and identity/news.example.net only, us-east-1.",
  },
  {
    id: "sandbox",
    lead: (
      <span className="af-warn">
        <Ico name="warn" />
      </span>
    ),
    title: "Production access in each sending region",
    detail: "eu-west-1 is in the sandbox: 200 messages in 24 hours, to verified addresses only.",
  },
  {
    id: "sources",
    lead: <Ico name="send" />,
    title: "Send test, newsletters and journeys go out through SES",
    detail:
      "Their events return on afluem-ses-events. Senders outside Afluem keep sending as they do.",
  },
  {
    id: "limits",
    lead: <Ico name="sliders" />,
    title: "Sending limits stay under the SES max send rate",
    detail: "50 messages per second in us-east-1.",
  },
];

/** One provider connection: its regions, event stream, permission checks and the upgrade to sending. */
export function ProviderScreen({ disconnecting = false }: { disconnecting?: boolean } = {}) {
  const [open, setOpen] = useState(disconnecting);
  return (
    <Settings page="providers">
      <PageHeader
        crumbs="Providers"
        title={CONNECTION}
        description="Observe since 2026-11-30, connected by Ana Souza"
        actions={
          <>
            <Button>
              <Ico name="refresh" />
              Verify now
            </Button>
            <Button variant="danger" onClick={() => setOpen(true)}>
              Disconnect
            </Button>
          </>
        }
      />
      <div className="af-split">
        <div className="af-stack af-stack--loose">
          <Card title="Regions" aside={<p>Now</p>}>
            <DataTable
              bare
              label="Account health by region"
              columns={REGION_HEALTH}
              rows={REGIONS}
              rowKey={(r) => r.region}
            />
          </Card>
          <Card title="Event stream" aside={<LiveState state="live" at="14:32:05" />} padded>
            <KeyValue
              wide
              items={[
                { label: "Route", value: "SNS to SQS" },
                { label: "Queue", value: "afluem-ses-events", mono: true },
                { label: "Sets", value: "prod-transactional, prod-marketing", mono: true },
                { label: "In queue", value: "12", mono: true },
                { label: "Lag", value: "2 s", mono: true },
                { label: "Events, 24h", value: "52,318", mono: true },
              ]}
            />
          </Card>
          <Card title="Permission checks" aside={<p>Every 15m</p>}>
            <Timeline items={CHECK_HISTORY} />
          </Card>
          <Card title="Send through Afluem" aside={muted("Not set up")}>
            <ItemList items={SEND_CHANGES} />
            <div className="af-card-body">
              <div className="af-row">
                <Button variant="primary">Set up sending</Button>
              </div>
            </div>
          </Card>
        </div>
        <Panel label="Connection">
          <PanelSection title="Connection">
            <PanelRow label="Provider">Amazon SES</PanelRow>
            <PanelRow label="Mode">Observe</PanelRow>
            <PanelRow label="Account">{mono(ACCOUNT)}</PanelRow>
            <PanelRow label="Credentials">Assumed role</PanelRow>
          </PanelSection>
          <PanelSection title="Role">
            <dl className="af-kv af-kv--wide">
              <CopyValue label="Role ARN" value={ROLE_ARN} />
              <CopyValue label="External ID" value={EXTERNAL_ID} />
            </dl>
          </PanelSection>
          <PanelSection title="Capabilities">
            <PanelRow label="Events">
              <Status status="ok">On</Status>
            </PanelRow>
            <PanelRow label="Account health">
              <Status status="ok">On</Status>
            </PanelRow>
            <PanelRow label="Identities">
              <Status status="ok">On</Status>
            </PanelRow>
            <PanelRow label="Reputation">
              <Status status="ok">On</Status>
            </PanelRow>
            <PanelRow label="DNS automation">{muted("Not granted")}</PanelRow>
            <PanelRow label="Send">{muted("Not set up")}</PanelRow>
            <PanelRow label="Dedicated IPs">{muted("Not granted")}</PanelRow>
          </PanelSection>
        </Panel>
      </div>
      <DisconnectDialog open={open} onOpenChange={setOpen} />
    </Settings>
  );
}

/** Infrastructure before any provider is connected: one way forward. */
export function FirstRunScreen() {
  return (
    <Console view="infrastructure" page="overview" fresh>
      <PageHeader crumbs="Infrastructure" title="Overview" />
      <EmptyState
        icon={<Ico name="server" />}
        title="No provider connected yet."
        action={
          <Button variant="primary" size="sm" render={<a href={CONNECT_HREF} />}>
            Connect a provider
          </Button>
        }
      />
    </Console>
  );
}
