import { Card, Button, Title, Flex, Image, Text } from "@mantine/core";
import { useState, useEffect } from "react";
import fallbackImage from "./product_pictures/fallback.jpeg";

export function Item_Box({ title, picture, description, onAddToCart }) {
  const isStunSortingSystem = title === "Stun Sorting System";
  const [size, setSize] = useState(isStunSortingSystem ? "Robust" : "Lite");
  const sizes = isStunSortingSystem
    ? ["Robust", "Micro", "Micro Premium"]
    : ["Lite", "Pro", "Ultra"];

  const [random, setRandom] = useState(() => Math.floor(Math.random() * 4) + 1);

  const [mobile, setMobile] = useState(window.innerWidth < 1000);
  
    useEffect(() => {
      const updateMobile = () => setMobile(window.innerWidth < 1000);
  
      window.addEventListener("resize", updateMobile);
      return () => window.removeEventListener("resize", updateMobile);
    }, []);

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Flex direction={mobile ? "column" : "row"} gap="md">
        <Image
          radius="md"
          w={mobile? "72vw" : "20rem"}
          h="auto"
          src={picture}
          fallbackSrc={fallbackImage}
        />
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
              onClick={() => onAddToCart({ title, size })}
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
