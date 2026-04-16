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
        <Text className="text-[40px] font-extrabold leading-[50px] tracking-[-1.6px] text-ink">
          {modulesDashboard.headline}
        </Text>
        <View className="self-start rounded-full border border-brand-100 bg-brand-100/50 px-3 py-1.5">
          <Text className="text-[11px] font-bold tracking-[1.6px] text-[#4D7E67]">12-DAY MOMENTUM</Text>
        </View>
      </View>

      <DashboardCard className="mt-7 overflow-hidden px-6 py-6">
        <View className="absolute -right-10 -top-8 h-32 w-32 rounded-full bg-brand-100/40" />
        <Text className="text-[15px] font-bold tracking-[2.5px] text-muted">DAILY GOAL</Text>
        <View className="mt-7 flex-row items-center justify-between">
          <View className="gap-2">
            <Text className="text-[52px] font-extrabold tracking-[-2px] text-brand-700">
              {modulesDashboard.dailyGoal}%
            </Text>
            <Text className="text-[16px] text-muted">{modulesDashboard.dailyGoalCopy}</Text>
          </View>

          <View className="h-28 w-28 items-center justify-center rounded-full border-[10px] border-brand-700 bg-white">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-brand-100/70">
              <MaterialCommunityIcons name="star-four-points" size={30} color="#067647" />
            </View>
          </View>
        </View>

        <View className="mt-5">
          <View className="h-2 w-full overflow-hidden rounded-full bg-[#E5EEE9]">
            <View className="h-2 w-[75%] rounded-full bg-brand-700" />
          </View>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-[12px] font-semibold tracking-[1px] text-muted">75% completed</Text>
            <Text className="text-[12px] font-semibold tracking-[1px] text-muted">15m target</Text>
          </View>
        </View>
      </DashboardCard>

      <DashboardGradientCard className="mt-7 px-6 py-6">
        <View className="absolute right-6 top-6 h-11 w-11 items-center justify-center rounded-full bg-white/15">
          <MaterialCommunityIcons name="star" size={24} color="#FFFFFF" />
        </View>
        <View className="absolute -left-10 bottom-8 h-40 w-40 rounded-full bg-white/10" />
        <View className="self-start rounded-full bg-white/18 px-4 py-2">
          <Text className="text-[13px] font-bold tracking-[2px] text-white">
            {modulesDashboard.peakEyebrow}
          </Text>
        </View>
        <Text className="mt-8 max-w-[270px] text-[32px] font-bold leading-10 text-white">
          {modulesDashboard.peakTitle}
        </Text>
        <Text className="mt-5 max-w-[280px] text-[17px] leading-8 text-white/85">
          {modulesDashboard.peakDescription}
        </Text>
        <View className="mt-5 flex-row gap-2">
          <View className="rounded-full bg-white/20 px-3 py-1.5">
            <Text className="text-[11px] font-bold tracking-[1.2px] text-white">15 MIN</Text>
          </View>
          <View className="rounded-full bg-white/20 px-3 py-1.5">
            <Text className="text-[11px] font-bold tracking-[1.2px] text-white">SPEAKING</Text>
          </View>
        </View>
        <DashboardPrimaryButton
          label="Start Lesson"
          subtle
          className="mt-7"
          onPress={() => router.push("/modules/today-plan" as Href)}
        />
      </DashboardGradientCard>

      <View className="mt-6 flex-row gap-4">
        <Pressable className="flex-1" onPress={() => router.push("/modules/progress" as Href)}>
          <DashboardCard className="min-h-[152px] px-6 py-5">
            <MaterialCommunityIcons name="lightning-bolt-outline" size={30} color="#4A6B5D" />
            <Text className="mt-7 text-[44px] font-extrabold tracking-[-1.2px] text-ink">
              {modulesDashboard.streakValue}
            </Text>
            <Text className="text-[16px] text-muted">{modulesDashboard.streakLabel}</Text>
            <Text className="mt-1 text-[12px] text-muted">+2 from last week</Text>
          </DashboardCard>
        </Pressable>
        <Pressable className="flex-1" onPress={() => router.push("/modules/recent-words" as Href)}>
          <DashboardCard className="min-h-[152px] px-6 py-5">
            <MaterialCommunityIcons
              name="book-open-page-variant-outline"
              size={30}
              color="#4A6B5D"
            />
            <Text className="mt-7 text-[44px] font-extrabold tracking-[-1.2px] text-ink">
              {modulesDashboard.wordValue}
            </Text>
            <Text className="text-[16px] text-muted">{modulesDashboard.wordLabel}</Text>
            <Text className="mt-1 text-[12px] text-muted">Top 15% this month</Text>
          </DashboardCard>
        </Pressable>
      </View>
    </DashboardShell>
  );
}
