import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Field } from "../field/field.tsx";
import { EmailInput, emailSuggestions } from "./email-input.tsx";

function Harness({ domains }: { domains?: string[] }) {
  const [value, setValue] = useState("");
  return (
    <Field label="To">
      <EmailInput value={value} onValueChange={setValue} domains={domains} />
    </Field>
  );
}

describe("emailSuggestions", () => {
  it("offers nothing before @, then the given domains first and the popular ones after", () => {
    expect(emailSuggestions("ops")).toEqual([]);
    expect(emailSuggestions("ops@", ["example.org"]).slice(0, 3)).toEqual([
      "ops@example.org",
      "ops@gmail.com",
      "ops@outlook.com",
    ]);
  });

  it("narrows to the domains that start with what follows @, and stops once one is complete", () => {
    expect(emailSuggestions("ops@g")).toEqual(["ops@gmail.com"]);
    expect(emailSuggestions("ops@gmail.com")).toEqual([]);
    expect(emailSuggestions("@gmail")).toEqual([]);
  });
});

describe("EmailInput", () => {
  it("is the field's control and fills the address picked from the list", async () => {
    render(<Harness domains={["example.org"]} />);
    const user = userEvent.setup();
    const input = screen.getByRole("combobox", { name: "To" });
    await user.type(input, "ops@");
    expect(await screen.findByRole("option", { name: "ops@example.org" })).toBeTruthy();
    expect(screen.getByRole("option", { name: "ops@gmail.com" })).toBeTruthy();
    await user.type(input, "gm");
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["ops@gmail.com"]);
    await user.keyboard("{Enter}");
    expect((input as HTMLInputElement).value).toBe("ops@gmail.com");
  });
});
