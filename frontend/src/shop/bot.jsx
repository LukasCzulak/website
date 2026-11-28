import { Text, Card, CloseButton } from "@mantine/core";

export function Bot({ setChat }) {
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
          height: "70vh",
          width: "30vw",
          position: "fixed",
          right: "1.5rem",
          bottom: "1.5rem",
          zIndex: 1302,
        }}
      >
        <Text> Das hier ist der tolle Chatbot </Text>
        <CloseButton
          style={{
            position: "absolute",
            right: "1rem",
            top: "1rem",
          }}
          onClick={() => setChat(false)}
        />
      </Card>
    </>
  );
}
