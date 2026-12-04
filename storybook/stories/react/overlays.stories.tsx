import {
  Button,
  Dialog,
  RequestSheet,
  SecretDialog,
  ShortcutsProvider,
  ToastProvider,
  useShortcuts,
  useToast,
} from "@afluem/react";
import { useState } from "react";

export default {
  title: "React/Overlays",
  component: SecretDialog,
  subcomponents: {
    "Dialog.Popup": Dialog.Popup,
    "Dialog.Body": Dialog.Body,
    "Dialog.Footer": Dialog.Footer,
    ToastProvider,
    ShortcutsProvider,
    RequestSheet,
  },
  tags: ["autodocs"],
  globals: { layer: "console" },
  parameters: {
    docs: {
      description: {
        component:
          "What opens over the page. A dialog is parts in a namespace (`Dialog.Root`, `Dialog.Trigger`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Body`, `Dialog.Footer`, `Dialog.Close`); toasts and shortcuts come from their providers through `useToast` and `useShortcut`.",
      },
    },
  },
};

export const ConfirmDialog = {
  parameters: {
    docs: {
      description: {
        story:
          "A dialog is named for its one action and says the consequence. Escape and the backdrop close it; focus returns to the trigger.",
      },
    },
  },
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="danger" />}>Remove mail.example.com</Dialog.Trigger>
      <Dialog.Popup>
        <Dialog.Body>
          <Dialog.Title>Remove mail.example.com?</Dialog.Title>
          <Dialog.Description>
            Messages from this domain stop at once. 214 queued messages are returned to their
            senders.
          </Dialog.Description>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.Close render={<Button />}>Cancel</Dialog.Close>
          <Dialog.Close render={<Button variant="danger" />}>Remove domain</Dialog.Close>
        </Dialog.Footer>
      </Dialog.Popup>
    </Dialog.Root>
  ),
};

function SecretDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Create API key
      </Button>
      <SecretDialog
        open={open}
        onOpenChange={setOpen}
        title="API key prod-billing created"
        secret="afl_live_7Qm2Vx9KcT4pN8wR3sB6yD1fH5jL0aZe"
      >
        <dl className="af-kv af-kv--wide">
          <dt>Access</dt>
          <dd>Send only</dd>
          <dt>Expires</dt>
          <dd className="af-mono">2027-02-27</dd>
        </dl>
      </SecretDialog>
    </>
  );
}

export const SecretShownOnce = {
  parameters: {
    docs: {
      description: {
        story:
          "Escape and the backdrop do nothing. Done asks once when the key was not copied; Copy key reads Copied for two seconds.",
      },
    },
  },
  render: () => <SecretDemo />,
};

function ToastDemo() {
  const toast = useToast();
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <Button
        onClick={() =>
          toast.add({
            title: "Removed mia@example.org",
            description: "Mail to this address sends again.",
            undo: () => toast.add({ title: "mia@example.org is suppressed again" }),
          })
        }
      >
        Remove suppression
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast.add({
            kind: "fail",
            title: "Messages did not load.",
            description: "Nothing was changed. Reference req_8fK2mQ",
          })
        }
      >
        Fail a request
      </Button>
    </div>
  );
}

export const Toasts = {
  render: () => (
    <ToastProvider>
      <ToastDemo />
    </ToastProvider>
  ),
};

function HelpButton() {
  const { openHelp, enabled } = useShortcuts();
  return <Button onClick={openHelp}>Keyboard shortcuts ({enabled ? "on" : "off"})</Button>;
}

export const ShortcutsDialog = {
  parameters: {
    docs: {
      description: {
        story:
          "Press ? on the canvas, or the button. The switch turns single-key shortcuts off and keeps Cmd K.",
      },
    },
  },
  render: () => (
    <ShortcutsProvider>
      <HelpButton />
    </ShortcutsProvider>
  ),
};

function RequestDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>API request</Button>
      <RequestSheet
        open={open}
        onOpenChange={setOpen}
        origin="https://mail.example.com"
        requests={[
          { method: "GET", path: "/v1/stats/queue?provider=microsoft_365" },
          { method: "POST", path: "/v1/queues/microsoft_365/retry" },
        ]}
      />
    </>
  );
}

export const ApiRequest = {
  parameters: {
    docs: {
      description: {
        story:
          "The requests behind the view, filters applied, as `curl` with the key in a variable: what a person sees once, an agent or a script can repeat.",
      },
    },
  },
  render: () => <RequestDemo />,
};
