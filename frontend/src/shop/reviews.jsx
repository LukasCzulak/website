import { Text, Card, Flex, Title, ScrollArea } from "@mantine/core";
import { useCallback, useEffect, useRef, useState } from "react";
import { Review_Box } from "./review_box";

export function Reviews() {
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
      style={{ height: "85vh", width: mobile ? "95vw" : "30vw" }}
    >
      <Title pb="1rem" order={2}>
        Bewertungen anderer Kunden
      </Title>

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
      </ScrollArea>
    </Card>
  );
}
