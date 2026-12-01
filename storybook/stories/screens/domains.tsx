import {
  Button,
  Card,
  CodeBlock,
  type Column,
  DataTable,
  DnsRecord,
  KeyValue,
  PageHeader,
  Status,
  type StatusKind,
  Tabs,
} from "@afluem/react";
import { Console, Ico } from "./console.tsx";

const dash = <span className="af-muted">-</span>;

type Domain = {
  id: string;
  name: string;
  source: string;
  region: string | null;
  status: StatusKind;
  word: string;
  records: string;
  zone: string | null;
};

const DOMAINS: Domain[] = [
  {
    id: "mail",
    name: "mail.example.com",
    source: "Instance",
    region: null,
    status: "fail",
    word: "Mismatch",
    records: "4 of 6",
    zone: null,
  },
  {
    id: "ses-use1-example-com",
    name: "example.com",
    source: "Amazon SES",
    region: "us-east-1",
    status: "ok",
    word: "Verified",
    records: "6 of 6",
    zone: "Z0123456789EXAMPLE",
  },
  {
    id: "ses-use1-news",
    name: "news.example.net",
    source: "Amazon SES",
    region: "us-east-1",
    status: "warn",
    word: "No DMARC",
    records: "5 of 6",
    zone: null,
  },
  {
    id: "ses-euw1-example-com",
    name: "example.com",
    source: "Amazon SES",
    region: "eu-west-1",
    status: "ok",
    word: "Verified",
    records: "6 of 6",
    zone: "Z0123456789EXAMPLE",
  },
  {
    id: "ses-euw1-example-org",
    name: "example.org",
    source: "Amazon SES",
    region: "eu-west-1",
    status: "info",
    word: "Pending",
    records: "0 of 6",
    zone: "Z0987654321EXAMPLE",
  },
];

const DOMAIN_COLUMNS: Column<Domain>[] = [
  { id: "name", header: "Domain", mono: true, cell: (d) => d.name },
  { id: "source", header: "Source", width: 130, cell: (d) => d.source },
  { id: "region", header: "Region", width: 110, mono: true, cell: (d) => d.region ?? dash },
  {
    id: "status",
    header: "Status",
    width: 120,
    cell: (d) => <Status status={d.status}>{d.word}</Status>,
  },
  { id: "records", header: "Records", width: 90, align: "end", mono: true, cell: (d) => d.records },
  {
    id: "zone",
    header: "Route 53 zone",
    width: 200,
    mono: true,
    cell: (d) => d.zone ?? dash,
  },
];

/** Domains: the instance's own and the identities a provider brought in, side by side. */
export function DomainsScreen() {
  return (
    <Console view="infrastructure" page="domains">
      <PageHeader
        crumbs="Infrastructure"
        title="Domains"
        actions={
          <Button variant="primary">
            <Ico name="plus" />
            Add domain
          </Button>
        }
      />
      <DataTable
        label="Domains"
        columns={DOMAIN_COLUMNS}
        rows={DOMAINS}
        rowKey={(d) => d.id}
        rowHref={(d) => `#infrastructure/domains/${d.id}`}
        rowNavigation
      />
    </Console>
  );
}

const ZONE = "Z0987654321EXAMPLE";

const DNS_GRANT = `resource "aws_iam_role_policy" "afluem_dns" {
  name = "afluem-dns"
  role = aws_iam_role.afluem.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = ["route53:ChangeResourceRecordSets", "route53:GetChange"]
      Resource = ["arn:aws:route53:::hostedzone/${ZONE}", "arn:aws:route53:::change/*"]
    }]
  })
}
`;

const TOKENS = [
  "q7v3k2m9x4t8r1w6p5n0j3h7d2c9b4a6",
  "m2c8x5r9w1q4t7v3k6p0n2j8h5d1b7a3",
  "t5r1w8q2v6k9m3x7p4n1j5h9d3c6b2a8",
];

/** A domain that came from Amazon SES, still pending: its records, and Route 53 because its zone was found. */
export function ProviderDomainScreen() {
  return (
    <Console view="infrastructure" page="domains">
      <PageHeader
        crumbs="Domains"
        title="example.org"
        mono
        description="Amazon SES, eu-west-1"
        actions={
          <>
            <span className="af-mono af-muted">Checked 14:30 UTC</span>
            <Button>
              <Ico name="refresh" />
              Check DNS now
            </Button>
          </>
        }
      />
      <Tabs
        label="Domain"
        current="records"
        tabs={[
          {
            id: "records",
            label: "Records",
            href: "#infrastructure/domains/ses-euw1-example-org/records",
            count: 6,
          },
          {
            id: "messages",
            label: "Messages",
            href: "#infrastructure/domains/ses-euw1-example-org/messages",
          },
          {
            id: "settings",
            label: "Settings",
            href: "#infrastructure/domains/ses-euw1-example-org/settings",
          },
        ]}
      />
      <Card title="Route 53" aside={<Status status="info">Hosted zone found</Status>}>
        <div className="af-card-body af-stack">
          <KeyValue
            wide
            items={[
              { label: "Zone", value: `${ZONE}, example.org`, mono: true },
              { label: "Writes", value: "6 records", mono: true },
            ]}
          />
          <CodeBlock title="afluem-dns.tf" code={DNS_GRANT} />
          <div className="af-row">
            <Button variant="primary">Set up in Route 53</Button>
          </div>
        </div>
      </Card>
      <Card>
        {TOKENS.map((token, i) => (
          <DnsRecord
            key={token}
            name={`DKIM ${i + 1}`}
            host={`CNAME ${token}._domainkey`}
            expected={`${token}.dkim.eu-west-1.amazonses.com`}
            status="warn"
            word="Missing"
          />
        ))}
        <DnsRecord
          name="MAIL FROM"
          host="MX bounce"
          expected="10 feedback-smtp.eu-west-1.amazonses.com"
          status="warn"
          word="Missing"
        />
        <DnsRecord
          name="SPF"
          host="TXT bounce"
          expected="v=spf1 include:amazonses.com ~all"
          status="warn"
          word="Missing"
        />
        <DnsRecord
          name="DMARC"
          host="TXT _dmarc"
          expected="v=DMARC1; p=none; rua=mailto:dmarc@example.org"
          status="warn"
          word="Missing"
        />
      </Card>
    </Console>
  );
}
