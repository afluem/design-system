import {
  Checkbox,
  EmailInput,
  Field,
  FileDrop,
  Input,
  RadioGroup,
  Select,
  Switch,
} from "@afluem/react";
import { useState } from "react";

export default {
  title: "React/Forms",
  component: Field,
  subcomponents: { Input, EmailInput, Select, Checkbox, RadioGroup, Switch, FileDrop },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "A label above, one control, a help or an error below, never both. `Field` hands its control the id, the description and the invalid state. Checkboxes and radios wait for Save; a switch applies at once.",
      },
    },
  },
};

export const Fields = {
  args: {
    label: "Sending domain",
    required: true,
    help: "The domain in the From address. Subdomains keep your root reputation separate.",
    error: "",
  },
  render: (args: Parameters<typeof Field>[0]) => (
    <div className="af-form af-narrow">
      <Field {...args} error={args.error || undefined}>
        <Input mono defaultValue="mail.example.com" />
      </Field>
      <Field label="Webhook URL">
        <Input mono prefix="https://" placeholder="hooks.example.com/mail" />
      </Field>
      <Field
        label="Return-Path"
        error="example.con has no MX or A record. Check the spelling of the domain."
      >
        <Input mono defaultValue="bounce.example.con" />
      </Field>
      <div className="af-columns">
        <Field label="IP pool">
          <Select defaultValue="transactional">
            <option>transactional</option>
            <option>marketing</option>
          </Select>
        </Field>
        <Field label="Max rate">
          <Input mono defaultValue="600" suffix="msg/min" />
        </Field>
      </div>
    </div>
  ),
};

function ChoicesDemo() {
  const [tls, setTls] = useState(true);
  const [tracking, setTracking] = useState(false);
  const [suppress, setSuppress] = useState("first");
  return (
    <div className="af-form af-narrow">
      <Switch
        label="Require TLS for outbound"
        hint="Messages to servers without STARTTLS are deferred, not sent in clear text."
        checked={tls}
        onCheckedChange={setTls}
      />
      <Switch
        label="Open tracking"
        hint="Off by default. Adds a pixel to HTML parts."
        checked={tracking}
        onCheckedChange={setTracking}
      />
      <RadioGroup
        label="Suppress after"
        value={suppress}
        onValueChange={setSuppress}
        options={[
          {
            value: "first",
            label: "First hard bounce",
            hint: "5xx on RCPT TO. Recommended.",
          },
          { value: "three", label: "Three hard bounces in 30 days" },
        ]}
      />
      <Checkbox
        defaultChecked
        label="Notify postmaster@example.com when a domain fails verification"
      />
    </div>
  );
}

function EmailDemo() {
  const [to, setTo] = useState("ops@");
  return (
    <div className="af-form" style={{ maxWidth: 420, paddingBottom: 280 }}>
      <Field label="To">
        <EmailInput value={to} onValueChange={setTo} domains={["example.org"]} defaultOpen />
      </Field>
    </div>
  );
}

export const EmailAddress = {
  parameters: {
    docs: {
      description: {
        story:
          "After @, the domains the app passes, then the popular mailbox domains; typing narrows them, the arrow keys move and Enter fills the address.",
      },
    },
  },
  render: () => <EmailDemo />,
};

export const Choices = { render: () => <ChoicesDemo /> };

function FilesDemo() {
  const [file, setFile] = useState<{ name: string; detail: string } | undefined>();
  const pick = (files: File[]) =>
    files[0] && setFile({ name: files[0].name, detail: `${files[0].size} bytes` });
  return (
    <div className="af-form af-narrow">
      <FileDrop
        label="Drop a CSV file here"
        accept=".csv,text/csv"
        file={file}
        onFiles={pick}
        onRemove={() => setFile(undefined)}
      />
      <FileDrop
        label="Drop a CSV file here"
        file={{ name: "trial-signups-nov.csv", detail: "1,240 rows, 6 columns" }}
        onFiles={() => {}}
        onRemove={() => {}}
      />
    </div>
  );
}

export const Files = {
  parameters: {
    docs: {
      description: {
        story:
          "Empty, it takes a drop or opens the file picker, which is the keyboard path. Holding a file, it shows it with Replace and Remove.",
      },
    },
  },
  render: () => <FilesDemo />,
};
