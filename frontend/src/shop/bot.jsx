import {
  Card,
  CloseButton,
  Title,
  Button,
  Flex,
  Input,
  ScrollArea,
  Loader,
} from "@mantine/core";
import { useCallback, useEffect, useRef, useState } from "react";

export function Bot({ setChat }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTopFade, setShowTopFade] = useState(false);
  const [showBottomFade, setShowBottomFade] = useState(false);
  const isSubmitting = useRef(false);
  const scrollViewport = useRef(null);
  const answers = [
    "Bitte abonnieren Sie für dieses Feature unseren Premium-Service",
    "Bitte wenden Sie sich für dieses Problem an unseren menschlichen Support unter support-shop@lukasczulak.de",
  ];

  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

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
    const viewport = scrollViewport.current;
    if (viewport) {
      viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
      updateFadeEdges();
    }
  }, [messages, loading, updateFadeEdges]);

  const fadeMask = [
    showTopFade ? "transparent 0, black 1.5rem" : "black 0",
    showBottomFade
      ? "black calc(100% - 1.5rem), transparent 100%"
      : "black 100%",
  ].join(", ");

  const submitMessage = async (value) => {
    if (value?.preventDefault) {
      value.preventDefault();
    }
    if (isSubmitting.current) return;

    const message = typeof value === "string" ? value.trim() : input.trim();
    if (!message) return;

    isSubmitting.current = true;
    setLoading(true);
    setMessages((prevMessages) => [
      ...prevMessages,
      { text: message, sender: "user" },
    ]);
    setInput("");

    try {
      await delay(5000);
      const answer = answers[Math.floor(Math.random() * answers.length)];
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: answer, sender: "assistant" },
      ]);
    } finally {
      isSubmitting.current = false;
      setLoading(false);
    }
  };
  return (
    <>
      <div
        onClick={() => setChat(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 1301,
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
          height: mobile ? "95vh" : "70vh",
          width: mobile ? "85vw" : "30vw",
          position: "fixed",
          right: "1.5rem",
          bottom: "1.5rem",
          zIndex: 1302,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Title order={2} ta="center" mb="1rem">
          Willkommen bei Ihrem persönlichen KI-Assistenten
        </Title>
        <CloseButton
          style={{
            position: "absolute",
            right: "1rem",
            top: "1rem",
          }}
          onClick={() => setChat(false)}
        />
        <Flex direction="column" gap="sm" align="center" mb="1rem">
          <Title order={4}>
            {" "}
            Kommt Ihnen eines der folgenden Probleme bekannt vor?
          </Title>
          <Button
            variant="light"
            c="#000000"
            bg="#ECECEC"
            w={mobile ? "12rem" : "20rem"}
            h="auto"
            py="xs"
            styles={{
              label: {
                whiteSpace: "normal",
                textAlign: "center",
                lineHeight: 1.3,
              },
            }}
            disabled={loading}
            onClick={() => submitMessage("Mein Kolben klemmt")}
          >
            {" "}
            Mein Kolben klemmt{" "}
          </Button>
          <Button
            variant="light"
            c="#000000"
            bg="#ECECEC"
            w={mobile ? "12rem" : "20rem"}
            h="auto"
            py="xs"
            styles={{
              label: {
                whiteSpace: "normal",
                textAlign: "center",
                lineHeight: 1.3,
              },
            }}
            disabled={loading}
            onClick={() => submitMessage("Meine Truhen platzen")}
          >
            {" "}
            Meine Truhen platzen{" "}
          </Button>
          <Button
            variant="light"
            c="#000000"
            bg="#ECECEC"
            w={mobile ? "12rem" : "20rem"}
            h="auto"
            py="xs"
            styles={{
              label: {
                whiteSpace: "normal",
                textAlign: "center",
                lineHeight: 1.3,
              },
            }}
            disabled={loading}
            onClick={() => submitMessage("Verbrannter Geruch im Chunk")}
          >
            {" "}
            Verbrannter Geruch im Chunk{" "}
          </Button>
        </Flex>
        <ScrollArea
          mb="0.7rem"
          viewportRef={scrollViewport}
          onScrollPositionChange={updateFadeEdges}
          viewportProps={{
            style: {
              maskImage: `linear-gradient(to bottom, ${fadeMask})`,
              WebkitMaskImage: `linear-gradient(to bottom, ${fadeMask})`,
            },
          }}
        >
          <Flex direction="column" gap="xs">
            {messages.map((message, index) => (
              <Flex
                key={index}
                justify={message.sender === "user" ? "flex-end" : "flex-start"}
              >
                <Card
                  radius="md"
                  withBorder
                  maw="85%"
                  bg={message.sender === "assistant" ? "#ECECEC" : undefined}
                >
                  {message.text}
                </Card>
              </Flex>
            ))}
            {loading && (
              <Flex justify="flex-start">
                <Card radius="md" withBorder bg="#ECECEC">
                  <Loader color="rgba(0, 0, 0, 1)" type="dots" size="sm" />
                </Card>
              </Flex>
            )}
          </Flex>
        </ScrollArea>
        <form
          onSubmit={submitMessage}
          style={{ marginTop: "auto", width: "100%" }}
        >
          <Input
            placeholder={
              mobile
                ? "Frage deinen KI Assistenten"
                : "Frage deinen persönlichen Assistenten"
            }
            size="lg"
            value={input}
            onChange={(event) => setInput(event.currentTarget.value)}
            disabled={loading}
            w="100%"
          />
        </form>
      </Card>
    </>
  );
}
