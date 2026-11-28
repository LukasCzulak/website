import { Text, Card, Flex, Title } from "@mantine/core";
import { Review_Box } from "./review_box";

export function Reviews() {
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="lg"
      withBorder
      style={{ height: "85vh", width: "30vw" }}
    >
      <Title pb="1rem" order={2}>
        Bewertungen anderer Kunden
      </Title>
      <Flex direction="column" gap="lg">
        <Review_Box
          content="Hmmm. Hmm-hm, hmmm! Hm."
          translation="Hat ohne Baugenehmigung mein halbes Wohnzimmer weggerissen, um Platz für Trichter zu schaffen, aber meine Smaragde sind jetzt nach Nachnamen sortiert. 10/10."
          reviewer="Villager #14"
        />
        <Review_Box
          content="ᒲᒷ╎リ ꖌ𝙹ꖎʖᒷリ ⊣ᒷ⍑ℸ ∴╎ᒷ↸ᒷ∷!"
          translation="MEIN KOLBEN GEHT WIEDER!"
          reviewer="Verzauberer im Keller"
        />
        <Review_Box
          content="Tsssss…"
          translation="Wollte eigentlich nur den Ofen im Keller sprengen, war aber von der sauberen Kabelführung so gerührt, dass ich wieder hoch gegangen bin."
          reviewer="Anonymer Nutzer"
        />
      </Flex>
    </Card>
  );
}
