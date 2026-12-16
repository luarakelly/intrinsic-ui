import { Stack } from "@luarakelly/intrinsic-ui";

// Stack is a column by default, with a gap from the spacing scale.
export default function StackBasic() {
  return (
    <Stack gap="3">
      <div className="box">One</div>
      <div className="box">Two</div>
      <div className="box">Three</div>
    </Stack>
  );
}
