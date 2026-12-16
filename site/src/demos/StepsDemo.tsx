import { StepItem, Steps, Text } from "@luarakelly/intrinsic-ui";

const steps = [
  { title: "Install", text: "Add the package." },
  { title: "Import the styles", text: "Once, at your app root." },
  { title: "Compose", text: "Stack, Grid and friends." },
];

// Steps renders an <ol> and connects its StepItems with a line.
export default function StepsDemo() {
  return (
    <Steps>
      {steps.map((step, i) => (
        <StepItem key={step.title} label={<span className="step-dot">{i + 1}</span>}>
          <Text as="strong">{step.title}</Text>
          <Text as="p" className="muted">{step.text}</Text>
        </StepItem>
      ))}
    </Steps>
  );
}
