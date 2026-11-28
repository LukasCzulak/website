import { Text, Card, Button, Title } from "@mantine/core";
import { useState } from "react";

export function Review_Box({ content, translation, reviewer }) {
  const [translated, setTranslated] = useState(false);
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
    >
        <Title order={3}>★★★★★</Title>
      <Text> {translated ? translation : content} </Text>
      <Text size="sm" c="dimmed">{reviewer}</Text>
      <Button variant="subtle" onClick={() => setTranslated((value) => !value)}>
        {translated ? "Original anzeigen" : "Übersetzen"}
      </Button>
    </Card>
  );
}