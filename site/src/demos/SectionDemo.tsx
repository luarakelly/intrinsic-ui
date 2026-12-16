import { Card, Collection, Section, Stack, Text } from "@luarakelly/intrinsic-ui";

const posts = [
  { title: "Intrinsic layout", excerpt: "Let content decide." },
  { title: "Fluid tokens", excerpt: "clamp() all the way down." },
  { title: "No isMobile", excerpt: "Conditional rendering is a smell." },
];

export default function SectionDemo() {
  return (
    <Section gap="5" aria-labelledby="latest">
      <Stack gap="1">
        <Text as="h2" id="latest" className="text-xl font-bold">Latest posts</Text>
        <Text as="p" className="muted">A Section is a full-width grid; this one has one column.</Text>
      </Stack>

      {/* Collection = a Grid rendered as <ul>, children wrapped in <li> */}
      <Collection minColumnWidth="12rem" gap="3">
        {posts.map((post) => (
          <Card key={post.title} className="card" gap="1">
            <Text as="h3">{post.title}</Text>
            <Text as="p" className="muted">{post.excerpt}</Text>
          </Card>
        ))}
      </Collection>
    </Section>
  );
}
