import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { Pressable, Text, View } from "react-native";

import {
  DashboardCard,
  DashboardPrimaryButton,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { aiRecommendation } from "@/src/data/app-data";

export default function AiRecommendationScreen() {
  const router = useRouter();

  return (
    <DashboardShell accessory={{ type: "avatar", label: "JL" }}>
      <Text className="text-[48px] font-extrabold leading-[50px] tracking-[-1.8px] text-ink">
        {aiRecommendation.greeting}
      </Text>
      <Text className="mt-3 text-[18px] text-muted">{aiRecommendation.streakCopy}</Text>

      <DashboardCard className="mt-8 bg-[#EFF7F0] px-6 py-6">
        <View className="flex-row items-start justify-between">
          <View className="rounded-full bg-[#C8F7D6] px-4 py-2">
            <Text className="text-[13px] font-bold tracking-[1.5px] text-brand-900">
              {aiRecommendation.tag}
            </Text>
          </View>
          <View className="h-24 w-24 items-center justify-center rounded-[24px] bg-white">
            <MaterialCommunityIcons name="account-tie-outline" size={54} color="#35584B" />
          </View>
        </View>

        <Text className="mt-8 text-[34px] font-extrabold leading-10 tracking-[-1px] text-ink">
          {aiRecommendation.title}
        </Text>
        <Text className="mt-4 text-[18px] text-muted">{aiRecommendation.subtitle}</Text>

        <DashboardPrimaryButton
          label="Start Session"
          icon="play"
          className="mt-8"
          onPress={() => router.push("/ai/session")}
        />
      </DashboardCard>

      <View className="mt-8 flex-row gap-4">
        {aiRecommendation.progressCards.map((item) => (
          <DashboardCard key={item.id} className="flex-1 px-5 py-5">
            <View className="flex-row items-center justify-between">
              <MaterialCommunityIcons name={item.icon} size={28} color="#067647" />
              <Text className="text-[16px] font-bold text-muted">{item.value}</Text>
            </View>
            <Text className="mt-6 text-[15px] font-bold tracking-[1.4px] text-muted">
              {item.title}
            </Text>
            <View className="mt-5 h-3 rounded-full bg-[#D8E2DB]">
              <View
                className="h-3 rounded-full bg-brand-700"
                style={{ width: `${item.progress * 100}%` }}
              />
            </View>
          </DashboardCard>
        ))}
      </View>

      <Pressable onPress={() => router.push("/modules/today-plan" as Href)}>
        <DashboardCard className="mt-8 flex-row items-center gap-5 bg-[#F1F6F2] px-6 py-5">
          <View className="h-20 w-20 items-center justify-center rounded-[22px] bg-[#9AC3B0]">
            <MaterialCommunityIcons
              name={aiRecommendation.recentActivity.icon}
              size={34}
              color="#20483A"
            />
          </View>
          <View className="flex-1">
            <Text className="text-[18px] font-extrabold text-ink">
              {aiRecommendation.recentActivity.title}
            </Text>
            <Text className="mt-1 text-[16px] text-muted">
              {aiRecommendation.recentActivity.subtitle}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={30} color="#4A5A55" />
        </DashboardCard>
      </Pressable>
    </DashboardShell>
  );
}
