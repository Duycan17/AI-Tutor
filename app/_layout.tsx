import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { installGlobalPressFeedback } from "@/src/utils/install-press-feedback";

installGlobalPressFeedback();

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#F5FAF7" },
          animation: "slide_from_right",
        }}
      />
    </>
  );
}
