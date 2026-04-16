import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { Text, View } from "react-native";

import {
  DashboardPrimaryButton,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { emptyHomeState } from "@/src/data/app-data";

export default function EmptyHomeStateScreen() {
  const router = useRouter();

  return (
    <DashboardShell accessory={{ type: "avatar", label: "EF" }} contentClassName="items-center justify-center">
      <View className="mt-4 h-[420px] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[34px] bg-[#0F1E1A]">
        <View className="absolute -left-6 top-20 h-56 w-56 rotate-12 rounded-[50px] bg-brand-100/20" />
        <MaterialCommunityIcons name="book-open-page-variant" size={180} color="#D8E9E1" />
        <MaterialCommunityIcons name="leaf" size={82} color="#68D368" style={{ position: "absolute", top: 92 }} />
      </View>

      <Text className="mt-14 text-center text-[48px] font-extrabold tracking-[-1.6px] text-ink">
        {emptyHomeState.title}
      </Text>
      <Text className="mt-5 max-w-[320px] text-center text-[18px] leading-8 text-muted">
        {emptyHomeState.description}
      </Text>

      <DashboardPrimaryButton
        label="Review past lessons"
        className="mt-12 w-full"
        onPress={() => router.push("/modules/recent-words" as Href)}
      />
    </DashboardShell>
  );
}
