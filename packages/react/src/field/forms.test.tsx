import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Alert, AlertMark } from "../alert/alert.tsx";
import { Checkbox, RadioGroup, Switch } from "../choice/choice.tsx";
import { FileDrop } from "../file-drop/file-drop.tsx";
import { ItemList } from "../item-list/item-list.tsx";
import { LinkProvider } from "../link/link.tsx";
import { Metric } from "../metric/metric.tsx";
import { Field, Input, Select } from "./field.tsx";

describe("Field", () => {
  it("names its control and reads the help as its description", () => {
    render(
      <Field label="Sending domain" required help="The domain in the From address.">
        <Input mono defaultValue="mail.example.com" />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: /Sending domain/ });
    expect(input.hasAttribute("required")).toBe(true);
    const help = document.getElementById(input.getAttribute("aria-describedby") ?? "");
    expect(help?.textContent).toBe("The domain in the From address.");
    expect(input.hasAttribute("aria-invalid")).toBe(false);
  });

  it("shows the error in place of the help and marks the control invalid", () => {
    const { container } = render(
      <Field
        label="Return-Path"
        help="A subdomain you own."
        error="example.con has no MX or A record."
      >
        <Input defaultValue="bounce.example.con" />
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Return-Path" });
    expect(input.getAttribute("aria-invalid")).toBe("true");
    expect(container.querySelector(".af-input")?.hasAttribute("data-invalid")).toBe(true);
    expect(screen.queryByText("A subdomain you own.")).toBeNull();
    const message = document.getElementById(input.getAttribute("aria-describedby") ?? "");
    expect(message?.textContent).toBe("example.con has no MX or A record.");
  });

  it("wires a select the same way", () => {
    render(
      <Field label="IP pool">
        <Select defaultValue="transactional">
          <option>transactional</option>
          <option>marketing</option>
        </Select>
      </Field>,
    );
    expect((screen.getByRole("combobox", { name: "IP pool" }) as HTMLSelectElement).value).toBe(
      "transactional",
    );
  });
});

describe("choices", () => {
  it("groups radios under their question and reports the answer", () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup
        label="Consent"
        value="account"
        onValueChange={onValueChange}
        options={[
          { value: "account", label: "Onboarding and account mail only" },
          { value: "marketing", label: "Marketing", hint: "From the column opted_in." },
        ]}
      />,
    );
    expect(screen.getByRole("group", { name: "Consent" })).toBeTruthy();
    const marketing = screen.getByRole("radio", { name: /Marketing/ });
    expect((marketing as HTMLInputElement).checked).toBe(false);
    fireEvent.click(marketing);
    expect(onValueChange).toHaveBeenCalledWith("marketing");
  });

  it("makes a switch a switch that reports every flip", () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Require TLS for outbound" checked onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole("switch", { name: "Require TLS for outbound" });
    expect(control.getAttribute("aria-checked")).toBe("true");
    fireEvent.click(control);
    expect(onCheckedChange).toHaveBeenCalledWith(false);
  });

  it("names a checkbox by its label, hint included", () => {
    render(<Checkbox label="Notify the postmaster" hint="When a domain fails verification." />);
    expect(screen.getByRole("checkbox", { name: /Notify the postmaster/ })).toBeTruthy();
  });
});

describe("FileDrop", () => {
  const csv = new File(["email\n"], "trial-signups-nov.csv", { type: "text/csv" });

  it("takes a file from the picker and from a drop", () => {
    const onFiles = vi.fn();
    const { container } = render(<FileDrop label="Drop a CSV file here" onFiles={onFiles} />);
    fireEvent.change(screen.getByLabelText("Drop a CSV file here"), { target: { files: [csv] } });
    expect(onFiles).toHaveBeenLastCalledWith([csv]);
    fireEvent.drop(container.querySelector(".af-filedrop") as Element, {
      dataTransfer: { files: [csv] },
    });
    expect(onFiles).toHaveBeenCalledTimes(2);
  });

  it("shows the file it holds, with Replace and Remove", () => {
    const onRemove = vi.fn();
    render(
      <FileDrop
        label="Drop a CSV file here"
        file={{ name: "trial-signups-nov.csv", detail: "1,240 rows, 6 columns" }}
        onFiles={() => {}}
        onRemove={onRemove}
      />,
    );
    expect(screen.getByText("trial-signups-nov.csv")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Replace" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});

describe("Alert, ItemList and Metric", () => {
  it("interrupts only for a failure", () => {
    const { rerender } = render(<Alert tone="warn" title="DMARC is not published." />);
    expect(screen.getByRole("status").className).toBe("af-alert af-alert--warn");
    rerender(<Alert tone="fail" title="The queue is paused." />);
    expect(screen.getByRole("alert").className).toBe("af-alert af-alert--fail");
  });

  it("draws the glyph of its tone as decoration", () => {
    const { rerender } = render(<Alert title="Verification runs every 10 minutes." />);
    const glyph = () => screen.getByRole("status").querySelector("svg");
    expect(glyph()?.getAttribute("aria-hidden")).toBe("true");
    expect(glyph()?.querySelector("circle")).toBeTruthy();
    const info = glyph()?.querySelector("path")?.getAttribute("d");
    rerender(<Alert tone="warn" title="DMARC is not published." />);
    expect(glyph()?.querySelector("path")?.getAttribute("d")).not.toBe(info);
  });

  it("keeps the circled words in the sentence", () => {
    render(
      <Alert
        tone="fail"
        title={
          <>
            The disk is <AlertMark>96% full.</AlertMark>
          </>
        }
      />,
    );
    expect(screen.getByRole("alert").textContent).toBe("The disk is 96% full.");
    const mark = screen.getByText("96% full.");
    expect(mark.tagName).toBe("MARK");
    expect(mark.className).toBe("af-alert-mark");
  });

  it("keeps each item's action with it", () => {
    render(
      <ItemList
        items={[
          {
            id: "1",
            title: "Welcome to Acme",
            detail: "Requested by Ana Souza",
            end: <a href="/review/1">Review</a>,
          },
        ]}
      />,
    );
    expect(screen.getByRole("listitem").textContent).toBe(
      "Welcome to AcmeRequested by Ana SouzaReview",
    );
  });

  it("turns a metric into one link through the LinkProvider", () => {
    render(
      <LinkProvider render={(props) => <a {...props} data-router="" />}>
        <Metric label="Live journeys" value="2" detail="1 paused, 1 draft" href="/journeys" />
      </LinkProvider>,
    );
    const link = screen.getByRole("link", { name: /Live journeys/ });
    expect(link.className).toBe("af-metric");
    expect(link.hasAttribute("data-router")).toBe(true);
  });
});
