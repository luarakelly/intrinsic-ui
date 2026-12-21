import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { createRef } from "react";

import { FormField } from "./semantic-wrappers/FormField";
import { Input } from "./primitives/inputs/Input";
import { Select } from "./primitives/inputs/Select";
import { Textarea } from "./primitives/inputs/Textarea";

describe("FormField", () => {
  it("connects the label, hint and error to the control", () => {
    const { getByLabelText, getByText } = render(
      <FormField label="Email" hint="We never share it." error="Enter an email." required>
        <Input type="email" />
      </FormField>,
    );
    const input = getByLabelText(/Email/) as HTMLInputElement;
    expect(input.required).toBe(true);
    expect(input.getAttribute("aria-invalid")).toBe("true");
    const described = input.getAttribute("aria-describedby")!.split(" ");
    expect(described).toEqual([getByText("We never share it.").id, getByText("Enter an email.").id]);
  });

  it("keeps the control's own id and descriptions", () => {
    const { getByLabelText } = render(
      <FormField label="Message" hint="Markdown works.">
        <Textarea id="msg" aria-describedby="extra" />
      </FormField>,
    );
    const textarea = getByLabelText("Message");
    expect(textarea.id).toBe("msg");
    expect(textarea.getAttribute("aria-describedby")).toBe("extra msg-hint");
    expect(textarea.hasAttribute("aria-invalid")).toBe(false);
  });

  it("passes the props to a render function", () => {
    const { getByLabelText } = render(
      <FormField label="Topic" controlId="topic">
        {(control) => (
          <Select {...control}>
            <option>General</option>
          </Select>
        )}
      </FormField>,
    );
    expect(getByLabelText("Topic").tagName).toBe("SELECT");
  });
});

describe("form controls", () => {
  it("forward their refs and keep the user's classes", () => {
    const input = createRef<HTMLInputElement>();
    const textarea = createRef<HTMLTextAreaElement>();
    const select = createRef<HTMLSelectElement>();
    render(
      <>
        <Input ref={input} className="mine" />
        <Textarea ref={textarea} />
        <Select ref={select} />
      </>,
    );
    expect(input.current?.className).toBe("w-full min-w-0 mine");
    expect(textarea.current?.tagName).toBe("TEXTAREA");
    expect(select.current?.tagName).toBe("SELECT");
  });
});
