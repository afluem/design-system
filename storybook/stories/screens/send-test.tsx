import {
  Button,
  Dialog,
  Field,
  Input,
  InTransit,
  KeyValue,
  Receipt,
  type ReceiptLine,
  RubberStamp,
  Select,
  useShortcut,
} from "@afluem/react";
import { useEffect, useRef, useState } from "react";
import { Ico } from "./console.tsx";

export type SendTestPhase = "form" | "sending" | "result";

const STAGES = [
  "connect 203.0.113.26 -> mx.example.org:25",
  "EHLO mail.example.com",
  "STARTTLS",
  "MAIL FROM:<postmaster@mail.example.com>",
  "RCPT TO:<ops@example.org>",
  "DATA, 3.1 KB",
];

const SESSION: ReceiptLine[] = [
  { from: "C", text: "connect 203.0.113.26 -> mx.example.org:25", ms: 28.4 },
  { from: "S", text: "220 mx.example.org ESMTP", ms: 41.7 },
  { from: "C", text: "EHLO mail.example.com" },
  { from: "S", text: "250 mx.example.org, 7 extensions", ms: 11.9 },
  { from: "C", text: "STARTTLS" },
  {
    from: "S",
    text: "220 2.0.0 Ready to start TLS",
    ms: 5.8,
    notes: [{ text: "TLS 1.3, certificate trusted, expires 2027-05-02", tone: "ok" }],
  },
  { from: "C", text: "MAIL FROM:<postmaster@mail.example.com>" },
  { from: "S", text: "250 2.1.0 Sender ok", ms: 9.2 },
  { from: "C", text: "RCPT TO:<ops@example.org>" },
  { from: "S", text: "250 2.1.5 Recipient ok", ms: 10.4 },
  { from: "C", text: "DATA, 3.1 KB, DKIM d=mail.example.com" },
  { from: "S", text: "250 2.0.0 Queued as 4Yb2kQ", ms: 64.3 },
  { from: "C", text: "QUIT" },
  { from: "S", text: "221 2.0.0 Bye", ms: 1.9 },
];

export function SendTestButton({ onOpen }: { onOpen: () => void }) {
  useShortcut({ keys: "c", description: "Send test", group: "Infrastructure", run: onOpen });
  return (
    <Button variant="primary" onClick={onOpen}>
      <Ico name="send" />
      Send test
    </Button>
  );
}

export function SendTestDialog({
  open,
  onOpenChange,
  phase,
  onPhaseChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  phase: SendTestPhase;
  onPhaseChange: (phase: SendTestPhase) => void;
}) {
  const [to, setTo] = useState("ops@example.org");
  const [from, setFrom] = useState("postmaster@mail.example.com");
  const [pool, setPool] = useState("default");
  const first = useRef<HTMLInputElement>(null);
  const done = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    if (phase === "result") done.current?.focus();
    if (phase === "form") first.current?.focus();
  }, [open, phase]);
  const [stage, setStage] = useState(0);
  useEffect(() => {
    if (phase !== "sending") return;
    setStage(0);
    const timer = window.setInterval(() => {
      setStage((at) => {
        if (at + 1 < STAGES.length) return at + 1;
        window.clearInterval(timer);
        onPhaseChange("result");
        return at;
      });
    }, 260);
    return () => window.clearInterval(timer);
  }, [phase, onPhaseChange]);
  const send = () => onPhaseChange("sending");
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) onPhaseChange("form");
      }}
    >
      <Dialog.Popup
        className={phase === "result" ? "af-paper af-dialog--lg" : "af-paper"}
        wide
        initialFocus={phase === "result" ? done : first}
      >
        {phase === "result" ? (
          <>
            <Dialog.Body className="af-form">
              <Dialog.Title>Test to {to}</Dialog.Title>
              <div className="af-verdict">
                <div>
                  <RubberStamp tone="ok" code="250">
                    Delivered
                  </RubberStamp>
                  <KeyValue
                    items={[
                      {
                        label: "Message",
                        value: (
                          <a className="af-link af-mono" href="#infrastructure/messages/4Yb2kQ">
                            01JDX7R2M8QF
                          </a>
                        ),
                      },
                      { label: "Took", value: "173.6ms", mono: true },
                    ]}
                  />
                </div>
                <div className="af-tray">
                  <Receipt target="mx.example.org:25" lines={SESSION} />
                </div>
              </div>
            </Dialog.Body>
            <Dialog.Footer>
              <Button onClick={() => onPhaseChange("form")}>Send another</Button>
              <Dialog.Close
                render={
                  <Button ref={done} variant="primary">
                    Done
                  </Button>
                }
              />
            </Dialog.Footer>
          </>
        ) : (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              send();
            }}
          >
            <Dialog.Body className="af-form">
              <Dialog.Title>Send test</Dialog.Title>
              {phase === "sending" ? (
                <InTransit
                  label={`Sending to ${to}`}
                  stage={
                    <>
                      <span className="af-c">C:</span> {STAGES[stage]}
                    </>
                  }
                />
              ) : null}
              {phase === "sending" ? null : (
                <>
                  <Field label="To">
                    <Input
                      ref={first}
                      type="email"
                      required
                      value={to}
                      onChange={(event) => setTo(event.currentTarget.value)}
                    />
                  </Field>
                  <Field label="From">
                    <Select value={from} onChange={(event) => setFrom(event.currentTarget.value)}>
                      <option>postmaster@mail.example.com</option>
                      <option>billing@example.com</option>
                    </Select>
                  </Field>
                  <Field label="IP pool">
                    <Select value={pool} onChange={(event) => setPool(event.currentTarget.value)}>
                      <option value="default">default, 203.0.113.26</option>
                      <option value="warmup">warmup, 203.0.113.40</option>
                    </Select>
                  </Field>
                </>
              )}
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.Close render={<Button>Cancel</Button>} />
              <Button variant="primary" type="submit" loading={phase === "sending"}>
                Send test
              </Button>
            </Dialog.Footer>
          </form>
        )}
      </Dialog.Popup>
    </Dialog.Root>
  );
}
