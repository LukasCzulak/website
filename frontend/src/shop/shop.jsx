import { Text, Card, Title, Flex, List } from "@mantine/core";
import { Item_Box } from "./item_box";

export function Shopview({ onAddToCart }) {
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="lg"
      withBorder
      style={{ height: "90vh", width: "60vw" }}
    >
      <Flex direction="column" gap="lg">
        <Title order={2}> Entdecken Sie unsere Produktvielfalt </Title>
        <Item_Box
          title="Stun Sorting System"
          picture="./product_pictures/SSS"
          onAddToCart={onAddToCart}
          description={
            <>
              <Text>Nie wieder Kisten wühlen (ab Modell Micro bis Robust).</Text>
              <List withPadding spacing="xs">
                <List.Item>
                  SSS 1 Robust (SSS1R): 4 null + 40 Items, 3 Redstone Powder.
                  Vorteil: Robust, auch gegen viele Items. Nachteil: Größer nach hinten.
                </List.Item>
                <List.Item>
                  SSS 1 Micro (SSS1M): 4 null + 18 Items, nur 2 Redstone Powder.
                  Vorteil: Kompakt, wenig Items. Nachteil: Anfällig, wenn zu viele
                  Items reinkommen, weil 64 Items mehr als 2 Signalstärke geben.
                </List.Item>
                <List.Item>
                  SSS 1 Micro Premium (SSS1M Premium): SS, aber 21 null + 1 Item.
                  Vorteile und Nachteile von SS: Kostet nur ein einziges Item,
                  aber ein Stack davon gibt noch größeres Signal aus und macht
                  noch mehr kaputt.
                </List.Item>
              </List>
            </>
          }
        />
        <Item_Box
          title="Super Smell"
          picture="./product_pictures/SSM"
          onAddToCart={onAddToCart}
          description={
            <>
              <Text>
                8-16 Öfen auf Knopfdruck – auf Wunsch mit endloser Lava-Power!
              </Text>
              <List withPadding spacing="xs">
                <List.Item>
                  Super Smell Lite (SSM-L): 8 Öfen, klassischer Brennstoff-Slot
                  (Kohle, Kelp, Blaze Rods). Kompakt, passt in jeden Keller,
                  ideal für Gelegenheits-Spieler.
                </List.Item>
                <List.Item>
                  Super Smell Pro (SSM-P): 16 Öfen mit
                  High-Speed-Minecart-Verteilung und integriertem XP-Bank-Hebel
                  (einmal ziehen = gratis Level-30-Enchants abholen).
                </List.Item>
                <List.Item>
                  Super Smell Ultra (SSM-U): 16 Öfen + vollautomatische
                  Dripstone-Lava-Versorgung und geschlossenem Eimer-Recycling.
                  Verkaufsargument: „Einmal bauen, nie wieder Brennstoff
                  anfassen.“
                </List.Item>
              </List>
            </>
          }
        />
      </Flex>
    </Card>
  );
}
