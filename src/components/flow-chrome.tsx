import type { ComponentProps, PropsWithChildren, ReactNode } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type FlowScreenProps = PropsWithChildren<{
  header?: ReactNode;
  activeTab?: "modules" | "practice" | "ai" | "profile";
  contentClassName?: string;
}>;

type TabItem = {
  key: NonNullable<FlowScreenProps["activeTab"]>;
  label: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
  route: string;
};

const tabItems: TabItem[] = [
  { key: "modules", label: "Modules", icon: "book-open-variant", route: "/(tabs)/modules" },
  {
    key: "practice",
    label: "Practice",
    icon: "pencil-box-multiple-outline",
    route: "/(tabs)/practice",
  },
  { key: "ai", label: "AI Tutor", icon: "star-four-points-outline", route: "/(tabs)/ai-tutor" },
  { key: "profile", label: "Profile", icon: "account-circle-outline", route: "/(tabs)/profile" },
];

export function FlowScreen({
  children,
  header,
  activeTab,
  contentClassName = "",
}: FlowScreenProps) {
  return (
    <View className="flex-1 bg-canvas">
      <View className="absolute -left-20 top-16 h-64 w-64 rounded-full bg-brand-100/50" />
      <View className="absolute -right-16 top-28 h-56 w-56 rounded-full bg-[#8BFFB1]/25" />
      <View className="absolute bottom-24 -left-10 h-56 w-56 rounded-full bg-white/70" />
      <View className="absolute bottom-10 right-0 h-44 w-44 rounded-full bg-[#9DFFC0]/20" />

      {header}

      <ScrollView
        className="flex-1"
        contentContainerClassName={`px-6 pb-40 pt-6 ${contentClassName}`}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>

      <FlowBottomNav activeTab={activeTab} />
    </View>
  );
}

export function FlowHeader({
  title,
  leftIcon,
  onLeftPress,
  rightAccessory,
  titleCentered = false,
}: {
  title: string;
  leftIcon?: ComponentProps<typeof MaterialCommunityIcons>["name"];
  onLeftPress?: () => void;
  rightAccessory?: ReactNode;
  titleCentered?: boolean;
}) {
  return (
    <View className="border-b border-brand-900/5 bg-white/80">
      <SafeAreaView edges={["top"]}>
        <View className="flex-row items-center px-6 pb-4 pt-3">
          <View className={`flex-row items-center ${titleCentered ? "w-10" : ""}`}>
            {leftIcon ? (
              <Pressable
                onPress={onLeftPress}
                className="h-10 w-10 items-center justify-center rounded-full"
              >
                <MaterialCommunityIcons name={leftIcon} size={24} color="#065F46" />
              </Pressable>
            ) : null}
          </View>

          <View className={`flex-1 ${titleCentered ? "items-center" : ""}`}>
            <Text
              numberOfLines={1}
              className={`text-[20px] font-extrabold tracking-[-0.8px] text-brand-900 ${
                titleCentered ? "text-center" : ""
              }`}
            >
              {title}
            </Text>
          </View>

          <View className="min-w-10 items-end">{rightAccessory}</View>
        </View>
      </SafeAreaView>
    </View>
  );
}

export function HeaderAvatar({
  label,
  icon = "account",
  subtle = false,
}: {
  label?: string;
  icon?: ComponentProps<typeof MaterialCommunityIcons>["name"];
  subtle?: boolean;
}) {
  return (
    <View
      className={`h-11 w-11 items-center justify-center rounded-full border-2 ${
        subtle ? "border-brand-100 bg-white/90" : "border-[#5CFF92] bg-brand-900"
      }`}
    >
      {label ? (
        <Text className={`text-sm font-bold ${subtle ? "text-brand-900" : "text-white"}`}>
          {label}
        </Text>
      ) : (
        <MaterialCommunityIcons
          name={icon}
          size={20}
          color={subtle ? "#1F2937" : "#FFFFFF"}
        />
      )}
    </View>
  );
}

function FlowBottomNav({ activeTab }: { activeTab?: FlowScreenProps["activeTab"] }) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <View className="absolute bottom-0 left-0 right-0 border-t border-brand-900/5 bg-[#F5FAF7]">
      <SafeAreaView edges={["bottom"]}>
        <View className="flex-row items-center justify-between px-5 pb-3 pt-2">
          {tabItems.map((item) => {
            const focused = activeTab
              ? item.key === activeTab
              : pathname === item.route || pathname.startsWith(item.route.replace("/(tabs)", ""));

            return (
              <Pressable
                key={item.key}
                onPress={() => router.push(item.route as never)}
                className="min-w-[72px] items-center gap-1 px-1 py-1"
              >
                <MaterialCommunityIcons
                  name={item.icon}
                  size={22}
                  color={focused ? "#065F46" : "#9BBAB1"}
                />
                <Text className={`text-[10px] font-medium ${focused ? "text-brand-900" : "text-[#9BBAB1]"}`}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SafeAreaView>
    </View>
  );
}
