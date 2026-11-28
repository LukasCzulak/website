import { Card, Button, Title, Flex, Image } from "@mantine/core";
import { useState } from "react";
import fallbackImage from "./product_pictures/fallback.jpeg";

export function Item_Box({ title, picture, description, onAddToCart }) {
  const isStunSortingSystem = title === "Stun Sorting System";
  const [size, setSize] = useState(isStunSortingSystem ? "Robust" : "Lite");
  const sizes = isStunSortingSystem
    ? ["Robust", "Micro", "Micro Premium"]
    : ["Lite", "Pro", "Ultra"];

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Flex direction="row" gap="md">
        <Image
          radius="md"
          w="20rem"
          h="auto"
          src={picture}
          fallbackSrc={fallbackImage}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <Title order={3}> {title} </Title>
          {description}
          <Flex direction="row" pt="1rem" align="center" justify="space-between" gap="md">
            <Flex direction="row" gap="md">
              {sizes.map((sizeOption) => (
                <Button
                  key={sizeOption}
                  variant={size === sizeOption ? "filled" : "light"}
                  onClick={() => setSize(sizeOption)}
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
        </div>
      </Flex>
    </Card>
  );
}
