import { Card, Button, Title, Flex, Image, Text } from "@mantine/core";
import { useState, useEffect } from "react";
import fallbackImage from "./product_pictures/fallback.jpeg";
import comingSoonImage from "./product_pictures/coming_soon.png";

export function Item_Box({ title, picture, description, onAddToCart }) {
  const isStunSortingSystem = title === "Stun Sorting System";
  const [size, setSize] = useState(isStunSortingSystem ? "Robust" : "S");
  const sizes = isStunSortingSystem
    ? ["Robust", "Micro", "Micro Premium"]
    : ["S", "XXL"];

  const currentPicture =
    typeof picture === "object" && picture !== null ? picture[size] : picture;

  const [random, setRandom] = useState(() => Math.floor(Math.random() * 4) + 1);

  const coming_soon = ["Robust", "Micro", "Micro Premium"];
  const isComingSoon = coming_soon.includes(size);

  const [mobile, setMobile] = useState(window.innerWidth < 1000);
  
    useEffect(() => {
      const updateMobile = () => setMobile(window.innerWidth < 1000);
  
      window.addEventListener("resize", updateMobile);
      return () => window.removeEventListener("resize", updateMobile);
    }, []);

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Flex direction={mobile ? "column" : "row"} gap="md">
        <div
          style={{
            position: "relative",
            width: mobile ? "70vw" : "20rem",
            height: mobile ? "70vw" : "20rem",
            flexShrink: 0,
            overflow: "hidden",
          }}
        >
          <Image
            radius="md"
            w="100%"
            h="100%"
            fit="cover"
            src={currentPicture}
            fallbackSrc={fallbackImage}
            style={{ filter: isComingSoon ? 'blur(5px)' : "" }}
          />
          {isComingSoon && (
            <Image
              radius="md"
              w="100%"
              h="100%"
              fit="cover"
              src={comingSoonImage}
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 1,
                pointerEvents: "none",
              }}
            />
          )}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Title order={3}> {title} </Title>
          {description}
          <Flex direction="row" pt="1rem" align="center" justify="space-between" gap="md" wrap="wrap">
            <Flex direction="row" gap="md" wrap="wrap">
              {sizes.map((sizeOption) => (
                <Button
                  key={sizeOption}
                  variant={size === sizeOption ? "filled" : "light"}
                  onClick={() => {setSize(sizeOption), setRandom(Math.floor(Math.random() * 4) + 2)}}
                >
                  {sizeOption}
                </Button>
              ))}
            </Flex>
            <Button
              variant="subtle"
              onClick={() => {
                if (!isComingSoon) {
                  onAddToCart({ title, size });
                }
              }}
              disabled={isComingSoon}
            >
              In den Einkaufswagen
            </Button>
          </Flex>
          <Text size="sm" c="red"> Aktuell in {random} Einkaufswägen</Text>
        </div>
      </Flex>
    </Card>
  );
}
