import {
  Button,
  Card,
  CodeBlock,
  KeyValue,
  PageHeader,
  Panel,
  PanelSection,
  Status,
  Timeline,
} from "@afluem/react";
import { useState } from "react";
import { Console, Ico } from "./console.tsx";

const REQUEST = `POST /afluem HTTP/1.1
Host: hooks.example.com
Content-Type: application/json
User-Agent: Afluem-Webhooks/0.4.0
Afluem-Event: message.returned
Afluem-Delivery: 01JDX9C4H7TS
Afluem-Signature: t=1764513018,v1=5f2c9e0a41b7d3c8e6f1a2b4c5d7e9f0

{
  "id": "evt_01JDX9C4H7TS",
  "type": "message.returned",
  "created": "2026-11-30T14:28:18Z",
  "data": {
    "message": "01JDX5B1N0PW",
    "to": "joao@example.org",
    "reply": "550 5.1.1 Mailbox does not exist",
    "source": "prod-billing"
  }
}`;

const RESPONSE = `HTTP/1.1 503 Service Unavailable
Content-Type: text/html
Retry-After: 120
Content-Length: 47

<html><body>upstream unavailable</body></html>`;

export function WebhookDeliveryScreen() {
  const [state, setState] = useState<"retrying" | "sending" | "delivered">("retrying");
  const redeliver = () => {
    setState("sending");
    window.setTimeout(() => setState("delivered"), 600);
  };
  const delivered = state === "delivered";
  return (
    <Console view="infrastructure" page="webhooks">
      <PageHeader
        crumbs="Webhooks"
        title="message.returned"
        mono
        actions={
          <Button
            variant="primary"
            loading={state === "sending"}
            disabled={delivered}
            onClick={redeliver}
          >
            <Ico name="refresh" />
            Redeliver now
          </Button>
        }
      />
      <div className="af-split af-split--narrow">
        <div className="af-stack af-stack--loose">
          <Card
            className="af-paper"
            title="Attempts"
            aside={
              delivered ? (
                <Status status="ok">Delivered</Status>
              ) : (
                <Status status="warn" icon={<Ico name="refresh" size={14} />}>
                  Retrying
                </Status>
              )
            }
          >
            <Timeline
              items={[
                {
                  id: "1",
                  status: "fail",
                  title: "Attempt 1: no response",
                  detail: "Timed out after 30,000 ms. Next try in 120s.",
                  time: "14:28:18.402",
                },
                {
                  id: "2",
                  status: "warn",
                  title: "Attempt 2: 503",
                  detail: "Service Unavailable after 1,204 ms. Retry-After 120.",
                  time: "14:30:18.611",
                },
                delivered
                  ? {
                      id: "3",
                      status: "ok",
                      title: "Attempt 3: 200",
                      detail: "OK after 212 ms. Redelivered by Ana Souza.",
                      time: "14:31:02.540",
                    }
                  : { id: "3", status: "pending", title: "Attempt 3", time: "14:32:18" },
              ]}
            />
          </Card>
          <CodeBlock title="Request, attempt 2" code={REQUEST} />
          <CodeBlock title="Response, 503 in 1,204 ms" code={RESPONSE} />
        </div>
        <Panel label="Delivery facts">
          <PanelSection title="Delivery">
            <KeyValue
              wide
              items={[
                { label: "Id", value: "01JDX9C4H7TS", mono: true },
                { label: "Event", value: "message.returned", mono: true },
                {
                  label: "Message",
                  value: (
                    <a className="af-link af-mono" href="#infrastructure/messages/01JDX5B1N0PW">
                      01JDX5B1N0PW
                    </a>
                  ),
                },
                { label: "Endpoint", value: "hooks.example.com", mono: true },
              ]}
            />
          </PanelSection>
          <PanelSection title="Retries">
            <KeyValue
              wide
              items={[
                { label: "Attempt", value: delivered ? "3 of 5" : "2 of 5", mono: true },
                { label: "Next try", value: delivered ? "-" : "14:32:18", mono: true },
                { label: "Gives up", value: "2026-12-01 14:28", mono: true },
              ]}
            />
          </PanelSection>
        </Panel>
      </div>
    </Console>
  );
}
