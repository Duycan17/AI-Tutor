import { useRouter, type Href } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

import {
  DashboardCard,
  DashboardGradientCard,
  DashboardPrimaryButton,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { modulesDashboard } from "@/src/data/app-data";

export default function ModulesScreen() {
  const router = useRouter();

  return (
    <DashboardShell accessory={{ type: "avatar", label: "AT" }}>
      <View className="gap-2">
        <Text className="text-[18px] text-muted">{modulesDashboard.greeting}</Text>
        <Text className="text-[48px] font-extrabold leading-[50px] tracking-[-1.6px] text-ink">
          {modulesDashboard.headline}
        </Text>
      </View>

      <DashboardCard className="mt-8 px-6 py-6">
        <Text className="text-[15px] font-bold tracking-[2.5px] text-muted">DAILY GOAL</Text>
        <View className="mt-7 flex-row items-center justify-between">
          <View className="gap-2">
            <Text className="text-[52px] font-extrabold tracking-[-2px] text-brand-700">
              {modulesDashboard.dailyGoal}%
            </Text>
            <Text className="text-[16px] text-muted">{modulesDashboard.dailyGoalCopy}</Text>
          </View>

          <View className="h-28 w-28 items-center justify-center rounded-full border-[10px] border-brand-700">
            <MaterialCommunityIcons name="star-four-points" size={34} color="#067647" />
          </View>
        </View>
      </DashboardCard>

      <DashboardGradientCard className="mt-8 px-6 py-6">
        <View className="absolute right-6 top-6 h-11 w-11 items-center justify-center rounded-full bg-white/15">
          <MaterialCommunityIcons name="star" size={24} color="#FFFFFF" />
        </View>
        <View className="self-start rounded-full bg-white/18 px-4 py-2">
          <Text className="text-[13px] font-bold tracking-[2px] text-white">
            {modulesDashboard.peakEyebrow}
          </Text>
        </View>
        <Text className="mt-8 max-w-[270px] text-[32px] font-extrabold leading-10 text-white">
          {modulesDashboard.peakTitle}
        </Text>
        <Text className="mt-5 max-w-[280px] text-[17px] leading-8 text-white/85">
          {modulesDashboard.peakDescription}
        </Text>
        <DashboardPrimaryButton
          label="Start Lesson"
          subtle
          className="mt-8"
          onPress={() => router.push("/modules/today-plan" as Href)}
        />
      </DashboardGradientCard>

      <View className="mt-8 flex-row gap-4">
        <Pressable className="flex-1" onPress={() => router.push("/modules/progress" as Href)}>
          <DashboardCard className="min-h-[146px] px-6 py-5">
            <MaterialCommunityIcons name="lightning-bolt-outline" size={30} color="#4A6B5D" />
            <Text className="mt-7 text-[44px] font-extrabold tracking-[-1.2px] text-ink">
              {modulesDashboard.streakValue}
            </Text>
            <Text className="text-[16px] text-muted">{modulesDashboard.streakLabel}</Text>
          </DashboardCard>
        </Pressable>
        <Pressable className="flex-1" onPress={() => router.push("/modules/recent-words" as Href)}>
          <DashboardCard className="min-h-[146px] px-6 py-5">
            <MaterialCommunityIcons
              name="book-open-page-variant-outline"
              size={30}
              color="#4A6B5D"
            />
            <Text className="mt-7 text-[44px] font-extrabold tracking-[-1.2px] text-ink">
              {modulesDashboard.wordValue}
            </Text>
            <Text className="text-[16px] text-muted">{modulesDashboard.wordLabel}</Text>
          </DashboardCard>
        </Pressable>
      </View>
    </DashboardShell>
  );
}
