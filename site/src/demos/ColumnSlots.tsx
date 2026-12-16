import { Button, Card, Collection, ColumnBottom, ColumnTop, Text } from "@luarakelly/intrinsic-ui";

const plans = [
  { name: "Hobby", text: "For side projects." },
  { name: "Pro", text: "For teams that ship often, with a longer description that makes this card taller." },
  { name: "Scale", text: "For many teams." },
];

// Cards in a grid row share the same height; ColumnTop / ColumnBottom
// keep the content at the top and the button pinned to the bottom.
export default function ColumnSlots() {
  return (
    <Collection minColumnWidth="11rem" gap="3">
      {plans.map((plan) => (
        <Card key={plan.name} className="card" fullHeight justify="space-between" gap="4">
          <ColumnTop gap="1">
            <Text as="h3">{plan.name}</Text>
            <Text as="p" className="muted">{plan.text}</Text>
          </ColumnTop>
          <ColumnBottom>
            <Button className="btn" fullWidth>Choose</Button>
          </ColumnBottom>
        </Card>
      ))}
    </Collection>
  );
}
