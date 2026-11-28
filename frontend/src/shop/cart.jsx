import {
  Text,
  Card,
  CloseButton,
  List,
  Title,
  ActionIcon,
  Flex,
  Button,
  Input,
} from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";

export function Cart({ items, setCartOpen, onRemoveItem, onClearCart }) {
  const order = () => {
    onClearCart();
  };

  return (
    <>
      <div
        onClick={() => setCartOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1100,
          background: "rgba(0, 0, 0, 0.10)",
          backdropFilter: "blur(3px)",
          WebkitBackdropFilter: "blur(3px)",
        }}
      />
      <Card
        shadow="sm"
        padding="lg"
        radius="lg"
        withBorder
        style={{
          height: "80vh",
          width: "60vw",
          position: "fixed",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 1200,
        }}
      >
        <Title order={2} pb="2rem">
          Einkaufswagen
        </Title>
        {items.length > 0 ? (
          <List>
            {items.map((item, index) => (
              <List.Item key={`${item.title}-${item.size}-${index}`}>
                <Flex align="center" justify="space-between">
                  <Text>
                    {item.title} – {item.size}
                  </Text>
                  <ActionIcon
                    aria-label="Aus dem Warenkorb entfernen"
                    color="red"
                    variant="subtle"
                    onClick={() => onRemoveItem(index)}
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Flex>
              </List.Item>
            ))}
          </List>
        ) : (
          <Text c="dimmed">Der Warenkorb ist noch leer.</Text>
        )}
        <CloseButton
          style={{
            position: "absolute",
            right: "1rem",
            top: "1rem",
          }}
          onClick={() => setCartOpen(false)}
        />
        <Input.Wrapper mt="2rem" label="Ingame Name">
          <Input w="20rem" placeholder="Ingame Name" />
        </Input.Wrapper>
        <Input.Wrapper mt="1rem" label="Overworld Koordinaten">
          <Input w="20rem" placeholder="Overworld Koordinaten" />
        </Input.Wrapper>
        <Button
          w="200px"
          mt="1rem"
          onClick={order}
          disabled={items.length === 0}
        >
          Bestellung abschließen
        </Button>
      </Card>
    </>
  );
}
