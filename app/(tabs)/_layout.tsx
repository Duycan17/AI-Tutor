import { BlurView } from "expo-blur";
import { Tabs } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { AppTabIcon } from "@/src/components/app-tab-icon";
import { theme } from "@/src/constants/theme";

export default function TabsLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: "absolute",
          left: 12,
          right: 12,
          bottom: Math.max(insets.bottom * 0.45, 8),
          height: 72,
          borderTopWidth: 0,
          backgroundColor: "transparent",
          elevation: 0,
        },
        tabBarItemStyle: {
          paddingVertical: 6,
        },
        tabBarBackground: () => (
          <BlurView
            intensity={42}
            tint="light"
            style={{
              flex: 1,
              borderRadius: 24,
              overflow: "hidden",
              borderWidth: 1,
              borderColor: "rgba(6, 78, 59, 0.05)",
              backgroundColor: "rgba(245, 250, 247, 0.92)",
            }}
          />
        ),
        sceneStyle: {
          backgroundColor: theme.colors.canvas,
        },
      }}
    >
      <Tabs.Screen
        name="modules"
        options={{
          tabBarIcon: ({ focused }) => (
            <AppTabIcon focused={focused} label="Modules" iconName="book-open-variant" />
          ),
        }}
      />
      <Tabs.Screen
        name="practice"
        options={{
          tabBarIcon: ({ focused }) => (
            <AppTabIcon focused={focused} label="Practice" iconName="pencil-box-multiple-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="ai-tutor"
        options={{
          tabBarIcon: ({ focused }) => (
            <AppTabIcon focused={focused} label="AI Tutor" iconName="star-four-points-outline" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <AppTabIcon focused={focused} label="Profile" iconName="account-circle-outline" />
          ),
        }}
      />
    </Tabs>
  );
}
