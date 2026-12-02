import { Shopview } from "./shop";
import { Reviews } from "./reviews";
import { Bot } from "./bot";
import { Cart } from "./cart";
import { Flex, Button, Text, Title, ScrollArea } from "@mantine/core";
import { IconMessageChatbot, IconShoppingCart } from "@tabler/icons-react";
import { useEffect, useState, useCallback, useRef } from "react";
import { useHover } from "@mantine/hooks";

export function Shop() {
  const [chat, setChat] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const { hovered, ref } = useHover();

  const [showTopFade, setShowTopFade] = useState(false);
  const [showBottomFade, setShowBottomFade] = useState(false);
  const scrollViewport = useRef(null);

  const [mobile, setMobile] = useState(window.innerWidth < 1000);

  useEffect(() => {
    if (cartItems.length === 0) {
      localStorage.removeItem("cart");
    } else {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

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
  }, [mobile, updateFadeEdges]);

  const fadeMask = [
    showTopFade ? "transparent 0, black 1.5rem" : "black 0",
    showBottomFade
      ? "black calc(100% - 1.5rem), transparent 100%"
      : "black 100%",
  ].join(", ");

  return (
    <>
      <Title
        className="minecraft-title"
        mb={mobile ? "1rem" : 0}
        mt={mobile ? "1rem" : 0}
        w="95vw"
      >
        Dr. Stun & Sohn Redstone Technik
      </Title>
      <Title order={3} className="minecraft-slogan" w="95vw">
        Warum selbst fummeln, wenn Stun es auch für Sie erledigen kann?
      </Title>
      <Flex
        className="shop-page"
        direction={mobile ? "column" : "row"}
        gap="md"
        pt="2rem"
        style={{ width: "100%", boxSizing: "border-box" }}
        justify="flex-start"
        align="flex-start"
        ml={0}
      >
        {mobile ? (
          <ScrollArea
            mb="0.7rem"
            h="95vh"
            onScrollPositionChange={updateFadeEdges}
            viewportRef={scrollViewport}
            viewportProps={{
              style: {
                maskImage: `linear-gradient(to bottom, ${fadeMask})`,
                WebkitMaskImage: `linear-gradient(to bottom, ${fadeMask})`,
              },
            }}
          >
            <Shopview
              onAddToCart={(item) =>
                setCartItems((currentItems) => [...currentItems, item])
              }
            />
            <Reviews />
          </ScrollArea>
        ) : (
          <>
            <Shopview
              onAddToCart={(item) =>
                setCartItems((currentItems) => [...currentItems, item])
              }
            />
            <Reviews />
          </>
        )}
      </Flex>
      {!chat && (
        <Button
          shadow="sm"
          radius="xl"
          style={{
            position: "fixed",
            right: "3rem",
            bottom: "3rem",
            height: mobile ? "50px" : "64px",
            width: mobile ? "50px" : "64px",
            padding: 0,
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.55)",
            overflow: "visible",
            zIndex: 1300,
          }}
          onClick={() => setChat(true)}
        >
          <IconMessageChatbot size={mobile ? 38 : 44} stroke={2} />
        </Button>
      )}
      <div
        ref={ref}
        onClick={() => setCartOpen(true)}
        style={{
          position: "fixed",
          right: "1.5rem",
          top: mobile ? "2rem" : "1.5rem",
          cursor: "pointer",
          width: mobile ? 38 : 44,
          height: mobile ? 38 : 44,
          zIndex: 1300,
        }}
      >
        <IconShoppingCart
          size={mobile ? 38 : 44}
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
