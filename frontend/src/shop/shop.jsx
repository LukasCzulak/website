import { Text, Card, Title, Flex, List, ScrollArea } from "@mantine/core";
import { useCallback, useEffect, useRef, useState } from "react";
import { Item_Box } from "./item_box";

export function Shopview({ onAddToCart }) {
  const [showTopFade, setShowTopFade] = useState(false);
  const [showBottomFade, setShowBottomFade] = useState(false);
  const scrollViewport = useRef(null);

  const [mobile, setMobile] = useState(window.innerWidth < 1000);

  useEffect(() => {
    const updateMobile = () => setMobile(window.innerWidth < 1000);

    window.addEventListener("resize", updateMobile);
    return () => window.removeEventListener("resize", updateMobile);
  }, []);

  const updateFadeEdges = useCallback(() => {
    const viewport = scrollViewport.current;
    if (!viewport) return;

    setShowTopFade(viewport.scrollTop > 1);
    setShowBottomFade(
      viewport.scrollTop + viewport.clientHeight < viewport.scrollHeight - 1,
    );
  }, []);

  useEffect(() => {
    updateFadeEdges();
  }, [updateFadeEdges]);

  const fadeMask = [
    showTopFade ? "transparent 0, black 1.5rem" : "black 0",
    showBottomFade
      ? "black calc(100% - 1.5rem), transparent 100%"
      : "black 100%",
  ].join(", ");

  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="lg"
      withBorder
      style={{ height: "85vh", width: mobile ? "95vw" : "60vw" }}
    >
      <Title order={2}> Entdecken Sie unsere Produktvielfalt </Title>
      <ScrollArea
        mb="0.7rem"
        onScrollPositionChange={updateFadeEdges}
        viewportRef={scrollViewport}
        viewportProps={{
          style: {
            maskImage: `linear-gradient(to bottom, ${fadeMask})`,
            WebkitMaskImage: `linear-gradient(to bottom, ${fadeMask})`,
          },
        }}
      >
        <Flex direction="column" gap="lg">
          <Item_Box
            title="Super Smell"
            picture={{
              S: "/Super Smell S.png",
              XXL: "/Super Smell XXL.png",
            }}
            onAddToCart={onAddToCart}
            description={
              <>
                <Text>
                  Öfen auf Knopfdruck - sogar mit endlosem Kraftstoff!
                </Text>
                <List withPadding spacing="xs">
                  <List.Item>
                    Super Smell Small (SSM-S): 1 Ofen, vollautomatische Kraftstoff Zufuhr.
                    Kompakt, passt in jeden Keller, ideal für Gelegenheits-Spieler.
                  </List.Item>
                  <List.Item>
                    Super Smell XXL (SSM-XXL): 48 Öfen + vollautomatische
                    Kraftstoff-Versorgung. Items werden schneller geschmolzen als man abbauen kann!
                    Verkaufsargument: „Einmal bauen, nie wieder warten.“
                  </List.Item>
                </List>
              </>
            }
          />
          <Item_Box
            title="Stun Sorting System"
            picture="./product_pictures/SSS"
            onAddToCart={onAddToCart}
            description={
              <>
                <Text>
                  Nie wieder Kisten wühlen (ab Modell Micro bis Robust).
                </Text>
                <List withPadding spacing="xs">
                  <List.Item>
                    SSS 1 Robust (SSS1R): 4 null + 40 Items, 3 Redstone Powder.
                    Vorteil: Robust, auch gegen viele Items. Nachteil: Größer
                    nach hinten.
                  </List.Item>
                  <List.Item>
                    SSS 1 Micro (SSS1M): 4 null + 18 Items, nur 2 Redstone
                    Powder. Vorteil: Kompakt, wenig Items. Nachteil: Anfällig,
                    wenn zu viele Items reinkommen, weil 64 Items mehr als 2
                    Signalstärke geben.
                  </List.Item>
                  <List.Item>
                    SSS 1 Micro Premium (SSS1M Premium): SS, aber 21 null + 1
                    Item. Vorteile und Nachteile von SS: Kostet nur ein einziges
                    Item, aber ein Stack davon gibt noch größeres Signal aus und
                    macht noch mehr kaputt.
                  </List.Item>
                </List>
              </>
            }
          />
        </Flex>
      </ScrollArea>
    </Card>
  );
}
