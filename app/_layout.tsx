import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,

        // ✨ Professional transitions
        animation: "fade",
        animationDuration: 180,
      }}
    />
  );
}
