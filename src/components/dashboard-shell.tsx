import type { PropsWithChildren, ReactNode } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type HeaderAccessory =
  | { type: "avatar"; label: string }
  | { type: "bell"; badge?: boolean };

type DashboardShellProps = PropsWithChildren<{
  accessory?: HeaderAccessory;
  headerTitle?: string;
  contentClassName?: string;
  headerAction?: () => void;
  floatingHeader?: ReactNode;
}>;

export function DashboardShell({
  children,
  accessory = { type: "avatar", label: "JT" },
  headerTitle = "EnglishFlow",
  contentClassName = "",
  headerAction,
  floatingHeader,
}: DashboardShellProps) {
  return (
    <View className="flex-1 bg-canvas">
      <View className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-brand-100/40" />
      <View className="absolute -right-24 top-56 h-80 w-80 rounded-full bg-brand-100/25" />
      <View className="absolute bottom-28 left-10 h-52 w-52 rounded-full bg-white/60" />

      <View className="border-b border-brand-900/5 bg-white/80">
        <SafeAreaView edges={["top"]}>
          <View className="flex-row items-center justify-between px-6 pb-5 pt-3">
            <Pressable className="h-11 w-11 items-center justify-center rounded-full bg-brand-50">
              <MaterialCommunityIcons name="menu" size={28} color="#065F46" />
            </Pressable>

            <Text className="text-[24px] font-extrabold tracking-[-1px] text-brand-900">
              {headerTitle}
            </Text>

            <Pressable
              onPress={headerAction}
              disabled={!headerAction}
              className={`h-12 w-12 items-center justify-center rounded-full ${
                accessory.type === "avatar" ? "bg-brand-100" : "bg-transparent"
              }`}
            >
              {accessory.type === "avatar" ? (
                <Text className="text-sm font-bold text-brand-900">{accessory.label}</Text>
              ) : (
                <View>
                  <MaterialCommunityIcons name="bell-outline" size={28} color="#065F46" />
                  {accessory.badge ? (
                    <View className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full bg-[#C62828]" />
                  ) : null}
                </View>
              )}
            </Pressable>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerClassName={`px-6 pb-36 pt-6 ${contentClassName}`}
        showsVerticalScrollIndicator={false}
      >
        {floatingHeader}
        {children}
      </ScrollView>
    </View>
  );
}

export function DashboardCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <View
      className={`rounded-[28px] border border-brand-900/5 bg-white/90 ${className}`}
      style={{
        shadowColor: "#064E3B",
        shadowOpacity: 0.08,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 10 },
        elevation: 4,
      }}
    >
      {children}
    </View>
  );
}

export function DashboardGradientCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <LinearGradient
      colors={["#0B8D3B", "#24C85E"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className={`overflow-hidden rounded-[28px] ${className}`}
      style={{
        shadowColor: "#064E3B",
        shadowOpacity: 0.12,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 12 },
        elevation: 5,
      }}
    >
      {children}
    </LinearGradient>
  );
}

export function DashboardPrimaryButton({
  label,
  onPress,
  icon = "arrow-right-thin",
  subtle = false,
  className = "",
}: {
  label: string;
  onPress?: () => void;
  icon?: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  subtle?: boolean;
  className?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`min-h-[62px] flex-row items-center justify-center gap-2 rounded-[24px] px-6 ${
        subtle ? "bg-white text-brand-900" : "bg-brand-700"
      } ${className}`}
      style={{
        shadowColor: "#064E3B",
        shadowOpacity: subtle ? 0.06 : 0.12,
        shadowRadius: 18,
        shadowOffset: { width: 0, height: 10 },
        elevation: 4,
      }}
    >
      <Text className={`text-[18px] font-extrabold ${subtle ? "text-brand-900" : "text-white"}`}>
        {label}
      </Text>
      <MaterialCommunityIcons
        name={icon}
        size={24}
        color={subtle ? "#064E3B" : "#FFFFFF"}
      />
    </Pressable>
  );
}

export function MiniIconTile({
  icon,
  active = false,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  active?: boolean;
}) {
  return (
    <View
      className={`h-16 w-16 items-center justify-center rounded-[20px] ${
        active ? "bg-[#62F58A]" : "bg-brand-100/70"
      }`}
    >
      <MaterialCommunityIcons name={icon} size={30} color="#0B5131" />
    </View>
  );
}
