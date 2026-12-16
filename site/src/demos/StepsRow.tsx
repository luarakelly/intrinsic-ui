import { StepItem, Steps, Text } from "@luarakelly/intrinsic-ui";

// direction="row": a horizontal progress indicator.
export default function StepsRow() {
  return (
    <Steps direction="row">
      {["Cart", "Shipping", "Payment"].map((label, i) => (
        <StepItem key={label} label={<span className="step-dot">{i + 1}</span>}>
          <Text className="muted">{label}</Text>
        </StepItem>
      ))}
    </Steps>
  );
}
