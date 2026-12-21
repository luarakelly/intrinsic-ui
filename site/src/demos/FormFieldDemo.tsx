import { useState, type FormEvent } from "react";
import { Button, FormField, Input, Select, Stack, Success, Textarea } from "@luarakelly/intrinsic-ui";

export default function FormFieldDemo() {
  const [errors, setErrors] = useState<{ email?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = {
      email: /\S+@\S+\.\S+/.test(String(data.get("email"))) ? undefined : "Enter an email like you@example.com.",
      message: String(data.get("message")).trim() ? undefined : "Write a message.",
    };
    setErrors(next);
    setSent(!next.email && !next.message);
  };

  return (
    <form onSubmit={submit} noValidate>
      <Stack gap="4">
        <FormField label="Email" hint="Only used to reply." error={errors.email} required>
          <Input className="field" type="email" name="email" />
        </FormField>
        <FormField label="Topic">
          <Select className="field" name="topic">
            <option>General</option>
            <option>Bug report</option>
          </Select>
        </FormField>
        <FormField label="Message" error={errors.message} required>
          <Textarea className="field" name="message" rows={3} />
        </FormField>
        <Stack direction="row" gap="3" align="center">
          <Button className="btn btn-primary" type="submit">Send</Button>
          {sent && <Success>Sent (not really: this is a demo).</Success>}
        </Stack>
      </Stack>
    </form>
  );
}
