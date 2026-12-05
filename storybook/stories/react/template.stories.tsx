import { STARTERS as EMAIL_STARTERS, type StarterId } from "@afluem/email";
import {
  AuthorShare,
  Button,
  ChangeNote,
  Device,
  EditorBlock,
  EditorRow,
  EmailMeta,
  EmailPreview,
  TemplateEditor,
  type TemplateOption,
  TemplatePicker,
} from "@afluem/react";
import { useState } from "react";

const STARTERS: TemplateOption<StarterId>[] = EMAIL_STARTERS.map((starter) => ({
  value: starter.id,
  label: starter.label,
  hint: starter.hint,
  blocks: starter.blocks.map((block) => block.kind),
}));

const HELVETICA = "Helvetica, Arial, sans-serif";

export default {
  title: "React/Template",
  component: TemplateEditor,
  subcomponents: {
    EditorRow,
    EditorBlock,
    EmailMeta,
    ChangeNote,
    AuthorShare,
    EmailPreview,
    Device,
    TemplatePicker,
  },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "An email under review: block by block with who last wrote each one, the change a person made to the agent's draft, and the email as its readers will see it. The email keeps its own markup, fonts and colors; the console only frames it.",
      },
    },
  },
};

export const Editor = {
  args: { surface: "#ffffff", ink: "#1f2328" },
  render: (args: Parameters<typeof TemplateEditor>[0]) => (
    <TemplateEditor {...args}>
      <EditorRow by="Ana Souza">
        <EmailMeta
          subject="Welcome to Acme, {first_name}"
          preview="Your first campaign is five minutes away."
          from="Acme <hello@mail.example.com>"
        />
      </EditorRow>
      <EditorRow by="agent">
        <EditorBlock>
          <p style={{ margin: 0, fontSize: 16, lineHeight: "25px" }}>
            Your trial is ready. Most teams send their first campaign on day one.
          </p>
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
    </TemplateEditor>
  ),
};

export const Authorship = {
  render: () => (
    <div className="af-narrow">
      <AuthorShare
        parts={[
          { by: "agent", blocks: 5 },
          { by: "Ana Souza", blocks: 2 },
        ]}
      />
    </div>
  ),
};

function Email({ dark = false }: { dark?: boolean }) {
  return (
    <div style={{ padding: "24px 20px", fontFamily: HELVETICA }}>
      <div style={{ font: `700 18px/1 ${HELVETICA}`, letterSpacing: "-0.02em" }}>acme</div>
      <p
        style={{
          margin: "14px 0 0",
          fontSize: 15,
          lineHeight: "23px",
          color: dark ? "#d4d4d4" : undefined,
        }}
      >
        Your trial is ready. Import a list, pick a template, and press send.
      </p>
    </div>
  );
}

export const Preview = {
  parameters: {
    docs: {
      description: {
        story: "One frame per client, at a real width and in the email's own colors.",
      },
    },
  },
  render: () => (
    <EmailPreview>
      <Device label="Mobile, 320 px" width={320} phone surface="#ffffff" ink="#1f2328">
        <Email />
      </Device>
      <Device label="Mobile, dark mode" width={320} phone surface="#161616" ink="#ececec">
        <Email dark />
      </Device>
    </EmailPreview>
  ),
};

function Picker() {
  const [value, setValue] = useState<(typeof STARTERS)[number]["value"]>("product-update");
  return (
    <TemplatePicker label="Template" value={value} onValueChange={setValue} options={STARTERS} />
  );
}

export const Starters = {
  parameters: {
    docs: {
      description: {
        story:
          "The templates a newsletter starts from: one radio group of cards, each a thumbnail of its blocks, its name and what it is for. The arrow keys move between them.",
      },
    },
  },
  render: () => <Picker />,
};
