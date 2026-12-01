import {
  AuthorShare,
  Avatar,
  Button,
  ChangeNote,
  type CheckGroup,
  Checklist,
  Device,
  EditorBlock,
  EditorRow,
  EmailMeta,
  EmailPreview,
  PageHeader,
  Panel,
  PanelRow,
  PanelSection,
  Segmented,
  Status,
  Tabs,
  TemplateEditor,
  Timeline,
} from "@afluem/react";
import { type CSSProperties, type ReactNode, useState } from "react";
import { Console, Ico } from "./console.tsx";

const HELVETICA = "Helvetica, Arial, sans-serif";
const INTRO =
  "Your trial is ready. Most teams send their first campaign on day one: import a list, pick a template, and press send.";
const FOOTER = (
  <>
    Acme, 100 Example Street. You get this because you started a trial on 3 Nov 2026.{" "}
    <u>Unsubscribe</u>
  </>
);

function Frame({ current, children }: { current: "content" | "validation"; children: ReactNode }) {
  return (
    <Console view="messaging" page="templates">
      <PageHeader
        crumbs="Templates / Welcome series"
        title="Welcome to Acme, {first_name}"
        description={
          <>
            Email 1 of 3, version 3. <Status status="info">In review</Status>
          </>
        }
        actions={
          <>
            <Button>Request changes</Button>
            <Button variant="primary">
              <Ico name="check" />
              Approve version 3
            </Button>
          </>
        }
      />
      <Tabs
        label="Template"
        current={current}
        tabs={[
          { id: "content", label: "Content", href: "#messaging/templates/welcome/content" },
          {
            id: "validation",
            label: "Validation",
            href: "#messaging/templates/welcome/validation",
            count: 2,
          },
          {
            id: "versions",
            label: "Versions",
            href: "#messaging/templates/welcome/versions",
            count: 3,
          },
          { id: "plain", label: "Plain text", href: "#messaging/templates/welcome/plain" },
        ]}
      />
      {children}
    </Console>
  );
}

const body: CSSProperties = { margin: 0, fontSize: 16, lineHeight: "25px" };

const person = (name: string, note: ReactNode) => (
  <span className="af-author">
    <Avatar kind="person" name={name} />
    <b>{name}</b> {note}
  </span>
);

export function TemplateReviewScreen() {
  return (
    <Frame current="content">
      <div className="af-split">
        <TemplateEditor surface="#ffffff" ink="#1f2328">
          <EditorRow by="Ana Souza">
            <EmailMeta
              subject="Welcome to Acme, {first_name}"
              preview="Your first campaign is five minutes away."
              from="Acme <hello@mail.example.com>"
            />
          </EditorRow>
          <EditorRow by="agent">
            <EditorBlock style={{ paddingTop: 28 }}>
              <div style={{ font: `700 20px/1 ${HELVETICA}`, letterSpacing: "-0.02em" }}>acme</div>
            </EditorBlock>
          </EditorRow>
          <EditorRow by="agent">
            <EditorBlock>
              <h2 style={{ margin: "8px 0 0", font: `700 26px/32px ${HELVETICA}` }}>
                Welcome, Lena.
              </h2>
            </EditorBlock>
          </EditorRow>
          <EditorRow by="agent">
            <EditorBlock>
              <p style={body}>{INTRO}</p>
            </EditorBlock>
          </EditorRow>
          <EditorRow by="Ana Souza">
            <EditorBlock selected style={{ paddingTop: 16, paddingBottom: 16 }}>
              <span
                style={{
                  display: "inline-block",
                  padding: "12px 22px",
                  borderRadius: 6,
                  background: "#1f2328",
                  color: "#ffffff",
                  font: `600 15px/1 ${HELVETICA}`,
                }}
              >
                Send your first campaign
              </span>
              <ChangeNote
                by="Ana Souza"
                summary="edited the agent's draft, 14:21"
                before="Get started"
                after="Send your first campaign"
                actions={
                  <>
                    <Button size="sm">Restore the draft</Button>
                    <Button variant="ghost" size="sm">
                      Comment
                    </Button>
                  </>
                }
              />
            </EditorBlock>
          </EditorRow>
          <EditorRow by="agent">
            <EditorBlock>
              <p style={body}>
                Three things help the first send land in the inbox: a verified domain, a list of
                people who asked to hear from you, and a subject line that says what is inside.
              </p>
            </EditorBlock>
          </EditorRow>
          <EditorRow by="agent">
            <EditorBlock style={{ paddingTop: 24, paddingBottom: 28 }}>
              <p
                style={{
                  margin: 0,
                  paddingTop: 16,
                  borderTop: "1px solid #e5e7eb",
                  fontSize: 12,
                  lineHeight: "18px",
                  color: "#6b7280",
                }}
              >
                {FOOTER}
              </p>
            </EditorBlock>
          </EditorRow>
        </TemplateEditor>
        <Panel label="Review">
          <PanelSection title="Approval">
            <PanelRow label={person("Tiago Ferraz", "reviewer")}>
              <Status status="info">Waiting</Status>
            </PanelRow>
            <PanelRow label={person("Ana Souza", "requested, 14:30")} />
          </PanelSection>
          <PanelSection title="Who wrote this version">
            <AuthorShare
              parts={[
                { by: "agent", blocks: 5 },
                { by: "Ana Souza", blocks: 2 },
              ]}
            />
          </PanelSection>
          <PanelSection title="History">
            <Timeline
              flush
              items={[
                {
                  id: "requested",
                  lead: <Avatar kind="person" name="Ana Souza" />,
                  title: "Requested review",
                  detail: "Version 3, from Tiago Ferraz",
                  time: "14:30",
                },
                {
                  id: "shortened",
                  lead: <Avatar kind="agent" />,
                  title: "Shortened the intro",
                  detail: 'Version 3. Ana asked: "fewer words before the button"',
                  time: "14:26",
                },
                {
                  id: "edited",
                  lead: <Avatar kind="person" name="Ana Souza" />,
                  title: "Edited subject and button",
                  detail: "Version 2",
                  time: "14:21",
                },
                {
                  id: "drafted",
                  lead: <Avatar kind="agent" />,
                  title: "Drafted from the chat",
                  detail: (
                    <>
                      Version 1, from{" "}
                      <a href="#messaging/agent">Welcome series for November trials</a>
                    </>
                  ),
                  time: "14:03",
                },
              ]}
            />
          </PanelSection>
          <PanelSection title="Validation">
            <PanelRow
              label={
                <>
                  <span className="af-ok">12 passed</span>,{" "}
                  <span className="af-warn">2 warnings</span>
                </>
              }
            >
              <Button size="sm" render={<a href="#messaging/templates/welcome/validation" />}>
                Open
              </Button>
            </PanelRow>
          </PanelSection>
        </Panel>
      </div>
    </Frame>
  );
}

const code = (text: string) => <span className="af-mono">{text}</span>;

const CHECKS: CheckGroup[] = [
  {
    id: "content",
    title: "Content",
    checks: [
      {
        id: "subject",
        status: "ok",
        title: "Subject fits the inbox",
        detail: "Shown whole on mobile at 29 characters.",
        value: "29",
      },
      {
        id: "plain",
        status: "ok",
        title: "Plain-text version",
        detail: "Generated from the HTML.",
        value: "412 chars",
      },
      {
        id: "fallback",
        status: "warn",
        title: "{first_name} is empty for 41 contacts",
        detail: 'They would read "Welcome, ." Set a fallback such as "there".',
        value: "41",
        action: <Button size="sm">Set fallback</Button>,
      },
    ],
  },
  {
    id: "links",
    title: "Links and images",
    checks: [
      {
        id: "resolve",
        status: "ok",
        title: "3 links resolve",
        detail: "Each returned 200 in under 400 ms.",
        value: "200",
      },
      {
        id: "unsubscribe",
        status: "ok",
        title: "One-click unsubscribe",
        detail: <>Footer link and {code("List-Unsubscribe-Post")} header.</>,
        value: "RFC 8058",
      },
      { id: "alt", status: "ok", title: "Images have alt text", value: "1 of 1" },
      { id: "own", status: "ok", title: "Images served from your domain", value: "1 of 1" },
    ],
  },
  {
    id: "deliverability",
    title: "Deliverability",
    checks: [
      {
        id: "dkim",
        status: "ok",
        title: "From domain aligns with DKIM",
        detail: code("d=mail.example.com"),
        value: "aligned",
      },
      { id: "spf", status: "ok", title: "SPF and DMARC pass", value: "p=quarantine" },
      { id: "shorteners", status: "ok", title: "No link shorteners", value: "0" },
      {
        id: "size",
        status: "warn",
        title: "HTML is 98 KB",
        detail: "Gmail clips messages over 102 KB. 4 KB of room left for the footer and tracking.",
        value: "98 KB",
      },
    ],
  },
  {
    id: "rendering",
    title: "Rendering",
    checks: [
      { id: "dark", status: "ok", title: "Dark mode keeps the button readable", value: "8.2:1" },
      { id: "scroll", status: "ok", title: "No horizontal scroll at 320 px", value: "320 px" },
      {
        id: "outlook",
        status: "ok",
        title: "Button is a table cell for Outlook",
        value: "bulletproof",
      },
    ],
  },
];

function Email({ phone = false, dark = false }: { phone?: boolean; dark?: boolean }) {
  const side = phone ? 20 : 40;
  return (
    <div style={{ fontFamily: HELVETICA }}>
      <div
        style={{
          padding: `${phone ? 24 : 28}px ${side}px 0`,
          font: `700 ${phone ? 18 : 20}px/1 ${HELVETICA}`,
          letterSpacing: "-0.02em",
        }}
      >
        acme
      </div>
      <h2
        style={{
          margin: phone ? "16px 20px 8px" : "18px 40px 10px",
          font: phone ? `700 22px/28px ${HELVETICA}` : `700 26px/32px ${HELVETICA}`,
        }}
      >
        Welcome, Lena.
      </h2>
      <p
        style={{
          margin: `0 ${side}px`,
          fontSize: phone ? 15 : 16,
          lineHeight: phone ? "23px" : "25px",
          color: dark ? "#d4d4d4" : undefined,
        }}
      >
        {INTRO}
      </p>
      <div style={{ padding: phone ? "18px 20px" : "20px 40px" }}>
        <span
          style={{
            display: phone ? "block" : "inline-block",
            padding: phone ? "13px 0" : "12px 22px",
            borderRadius: 6,
            background: dark ? "#f2f2f2" : "#1f2328",
            color: dark ? "#161616" : "#ffffff",
            textAlign: phone ? "center" : undefined,
            font: `600 15px/1 ${HELVETICA}`,
          }}
        >
          Send your first campaign
        </span>
      </div>
      <p
        style={{
          margin: phone ? "0 20px 24px" : "0 40px 28px",
          paddingTop: phone ? 12 : 14,
          borderTop: `1px solid ${dark ? "#333333" : "#e5e7eb"}`,
          fontSize: phone ? 11.5 : 12,
          lineHeight: phone ? "17px" : "18px",
          color: dark ? "#a3a3a3" : "#6b7280",
        }}
      >
        {FOOTER}
      </p>
    </div>
  );
}

export function ValidationScreen() {
  const [show, setShow] = useState("all");
  const on = (id: string) => show === "all" || show === id;
  return (
    <Frame current="validation">
      <div
        className="af-columns"
        style={{ "--af-columns": "440px minmax(0, 1fr)" } as CSSProperties}
      >
        <Checklist
          label="Validation"
          groups={CHECKS}
          meta="Version 3, 14:31"
          action={
            <Button size="sm">
              <Ico name="refresh" />
              Run again
            </Button>
          }
        />
        <EmailPreview
          toolbar={
            <>
              <Segmented
                label="Preview"
                value={show}
                onValueChange={setShow}
                options={[
                  { value: "all", label: "All" },
                  { value: "desktop", label: "Desktop" },
                  { value: "mobile", label: "Mobile" },
                  { value: "dark", label: "Dark" },
                ]}
              />
              <span className="af-panel-note">
                Previewing as <b className="af-strong">Lena</b>, lena@example.org
              </span>
            </>
          }
        >
          {on("desktop") ? (
            <Device label="Desktop, 600 px" width={600} surface="#ffffff" ink="#1f2328">
              <Email />
            </Device>
          ) : null}
          {on("mobile") ? (
            <Device label="Mobile, 320 px" width={320} phone surface="#ffffff" ink="#1f2328">
              <Email phone />
            </Device>
          ) : null}
          {on("dark") ? (
            <Device label="Mobile, dark mode" width={320} phone surface="#161616" ink="#ececec">
              <Email phone dark />
            </Device>
          ) : null}
        </EmailPreview>
      </div>
    </Frame>
  );
}
