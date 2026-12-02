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
import emailjs from "@emailjs/browser";
import { useState, useEffect } from "react";

export function Cart({ items, setCartOpen, onRemoveItem, onClearCart }) {
  const [ingameName, setIngameName] = useState("");
  const [coordinates, setCoordinates] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const [mobile, setMobile] = useState(window.innerWidth < 1000);
    
      useEffect(() => {
        const updateMobile = () => setMobile(window.innerWidth < 1000);
    
        window.addEventListener("resize", updateMobile);
        return () => window.removeEventListener("resize", updateMobile);
      }, []);

  const order = async () => {
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
    setStatusMessage("EmailJS ist noch nicht vollständig konfiguriert.");
    return;
    }

    if (!ingameName.trim() || !coordinates.trim()) {
    setStatusMessage("Bitte Ingame-Namen und Koordinaten ausfüllen.");
    return;
    }

    setIsSending(true);
    setStatusMessage("");

    try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        ingame_name: ingameName.trim(),
        coordinates: coordinates.trim(),
        cart_items: items
          .map((item) => `${item.title} – ${item.size}`)
          .join("\n"),
      },
      { publicKey },
    );

    onClearCart();
    setStatusMessage("Bestellung wurde verschickt.");
    } catch (error) {
    console.error("EmailJS konnte die Bestellung nicht senden:", error);
    setStatusMessage(
      "Die Bestellung konnte nicht versendet werden. Bitte später erneut versuchen.",
    );
    } finally {
    setIsSending(false);
    }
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
          height: "70vh",
          width: mobile ? "85vw" : "30vw",
          position: "fixed",
          right: "1.5rem",
          top: "1.5rem",
          zIndex: 1300,
          display: "flex",
          flexDirection: "column",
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
          <Input
            w={mobile ? "12rem" : "20rem"}
            placeholder="Ingame Name"
            value={ingameName}
            onChange={(event) => setIngameName(event.currentTarget.value)}
            required
          />
        </Input.Wrapper>
        <Input.Wrapper mt="1rem" label="Overworld Koordinaten">
          <Input
            w={mobile ? "12rem" : "20rem"}
            placeholder="Overworld Koordinaten"
            value={coordinates}
            onChange={(event) => setCoordinates(event.currentTarget.value)}
            required
          />
        </Input.Wrapper>
        <Button
          w="200px"
          mt="1rem"
          onClick={order}
          disabled={items.length === 0 || isSending || !coordinates || !ingameName}
          loading={isSending}
        >
          Bestellung abschließen
        </Button>
        {statusMessage && <Text mt="sm">{statusMessage}</Text>}
      </Card>
    </>
  );
}
