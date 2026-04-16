import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { Pressable, Text, View } from "react-native";

import {
  DashboardCard,
  DashboardPrimaryButton,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { dailyFlowVariant } from "@/src/data/app-data";

export default function DailyFlowScreen() {
  const router = useRouter();

  return (
    <DashboardShell accessory={{ type: "avatar", label: "SC" }}>
      <Text className="text-[18px] text-muted">{dailyFlowVariant.greeting}</Text>
      <Text className="mt-3 text-[52px] font-extrabold leading-[52px] tracking-[-1.8px] text-ink">
        {dailyFlowVariant.headline}
      </Text>

      <DashboardCard className="mt-8 overflow-hidden flex-row bg-white">
        <View className="flex-1 px-5 py-6">
          <View className="self-start rounded-full bg-brand-100 px-4 py-2">
            <Text className="text-[13px] font-bold tracking-[1.5px] text-brand-900">
              {dailyFlowVariant.resumeTag}
            </Text>
          </View>
          <Text className="mt-7 text-[30px] font-extrabold leading-9 tracking-[-1px] text-ink">
            {dailyFlowVariant.resumeTitle}
          </Text>
          <DashboardPrimaryButton
            label="Resume Lesson"
            icon="play"
            className="mt-8 min-h-[54px] rounded-[20px]"
            onPress={() => router.push("/modules/continue-lesson" as Href)}
          />
        </View>
        <View className="w-[40%] bg-[#0F1314] items-center justify-center">
          <MaterialCommunityIcons name="shield-check-outline" size={120} color="#CFE7DC" />
        </View>
      </DashboardCard>

      <View className="mt-8 flex-row gap-4">
        <DashboardCard className="flex-1 min-h-[154px] px-5 py-5 bg-[#F1F6F2]">
          <MaterialCommunityIcons name="lightning-bolt" size={34} color="#067647" />
          <Text className="mt-10 text-[42px] font-extrabold text-ink">{dailyFlowVariant.streakValue}</Text>
          <Text className="text-[16px] text-muted">Day Streak</Text>
        </DashboardCard>
        <DashboardCard className="flex-1 min-h-[154px] px-5 py-5 bg-[#E6F0EA]">
          <View className="flex-row items-center justify-between">
            <MaterialCommunityIcons name="star-circle-outline" size={28} color="#067647" />
            <View className="h-20 w-20 items-center justify-center rounded-full border-[5px] border-brand-700">
              <Text className="text-[16px] font-bold text-brand-700">75%</Text>
            </View>
          </View>
          <Text className="mt-5 text-[42px] font-extrabold text-ink">{dailyFlowVariant.pointsValue}</Text>
          <Text className="text-[16px] text-muted">Points Earned</Text>
        </DashboardCard>
      </View>

      <Text className="mt-8 text-[18px] text-muted">Upcoming Challenges</Text>
      <View className="mt-5 flex-row gap-4">
        {dailyFlowVariant.upcoming.map((item) => (
          <Pressable key={item.id} className="flex-1" onPress={() => router.push("/practice")}>
            <DashboardCard className="min-h-[136px] px-5 py-5">
              <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-brand-100">
                <MaterialCommunityIcons name={item.icon} size={28} color="#067647" />
              </View>
              <Text className="mt-6 text-[16px] font-extrabold text-ink">{item.title}</Text>
              <Text className="mt-1 text-[14px] text-muted">{item.subtitle}</Text>
            </DashboardCard>
          </Pressable>
        ))}
      </View>
    </DashboardShell>
  );
}
