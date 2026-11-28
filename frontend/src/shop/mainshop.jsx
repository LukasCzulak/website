import { Shopview } from "./shop";
import { Reviews } from "./reviews";
import { Bot } from "./bot";
import { Cart } from "./cart";
import { Flex, Button, Text, Title } from "@mantine/core";
import { IconMessageChatbot, IconShoppingCart } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useHover } from "@mantine/hooks";

export function Shop() {
  const [chat, setChat] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const { hovered, ref } = useHover();

  useEffect(() => {
    if (cartItems.length === 0) {
      localStorage.removeItem("cart");
    } else {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  return (
    <>
    <Title className="minecraft-title">Dr. Stun & Sohn Redstone Technik</Title>
    <Title order={3} className="minecraft-slogan">Warum selbst fummeln, wenn Stun es auch für Sie erledigen kann?</Title>
      <Flex
        className="shop-page"
        direction="row"
        gap="md"
        pt="2rem"
        style={{ width: "100%", boxSizing: "border-box" }}
        justify="flex-start"
        align="flex-start"
        ml={0}
      >
        <Shopview
          onAddToCart={(item) =>
            setCartItems((currentItems) => [...currentItems, item])
          }
        />
        <Reviews />
      </Flex>
      {!chat && (
        <Button
          shadow="sm"
          radius="xl"
          style={{
            position: "fixed",
            right: "3rem",
            bottom: "3rem",
            height: "64px",
            width: "64px",
            padding: 0,
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.55)",
            overflow: "visible",
            zIndex: 1300,
          }}
          onClick={() => setChat(true)}
        >
          <IconMessageChatbot size={44} stroke={2} />
        </Button>
      )}
      <div
        ref={ref}
        onClick={() => setCartOpen(true)}
        style={{
          position: "fixed",
          right: "1.5rem",
          top: "1.5rem",
          cursor: "pointer",
          width: 44,
          height: 44,
          zIndex: 1300,
        }}
      >
        <IconShoppingCart
          size={44}
          stroke={2}
          color={hovered ? "#A9A9A9" : "#000000"}
        />
        {cartItems.length > 0 && (
          <Text
            component="span"
            size="md"
            fw={700}
            c="white"
            bg="red"
            style={{
              position: "absolute",
              top: -8,
              right: -8,
              minWidth: 25,
              height: 25,
              padding: "0 5px",
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {cartItems.length}
          </Text>
        )}
      </div>
      {chat && <Bot setChat={setChat} />}
      {cartOpen && (
        <Cart
          items={cartItems}
          setCartOpen={setCartOpen}
          onClearCart={() => setCartItems([])}
          onRemoveItem={(itemIndex) =>
            setCartItems((currentItems) =>
              currentItems.filter((_, index) => index !== itemIndex),
            )
          }
        />
      )}
    </>
  );
}
