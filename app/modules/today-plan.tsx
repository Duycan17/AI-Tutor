import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { Pressable, Text, View } from "react-native";

import {
  DashboardCard,
  DashboardPrimaryButton,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { dailyPlanStack } from "@/src/data/app-data";

export default function TodayPlanScreen() {
  const router = useRouter();

  return (
    <DashboardShell accessory={{ type: "avatar", label: "A" }}>
      <Text className="text-[18px] tracking-[1.4px] text-muted">{dailyPlanStack.date}</Text>
      <Text className="mt-4 text-[52px] font-extrabold leading-[52px] tracking-[-1.8px] text-ink">
        {dailyPlanStack.title}
      </Text>

      <DashboardCard className="mt-10 px-6 py-6">
        <View className="flex-row items-center justify-between">
          <View className="rounded-full bg-brand-100 px-4 py-2">
            <Text className="text-[13px] font-bold tracking-[1.6px] text-brand-900">
              {dailyPlanStack.tag}
            </Text>
          </View>
          <Text className="text-[14px] font-bold text-muted">{dailyPlanStack.status}</Text>
        </View>

        <Text className="mt-8 text-[36px] font-extrabold leading-[42px] tracking-[-1.2px] text-ink">
          {dailyPlanStack.lessonTitle}
        </Text>
        <Text className="mt-6 text-[18px] leading-8 text-muted">{dailyPlanStack.lessonCopy}</Text>

        <View className="mt-7 flex-row items-center">
          <View className="flex-row">
            <View className="h-12 w-12 rounded-full bg-[#F6B26B]" />
            <View className="-ml-2 h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#62F58A]">
              <Text className="text-sm font-bold text-brand-900">+12</Text>
            </View>
          </View>
          <Text className="ml-4 text-[16px] text-muted">{dailyPlanStack.learners}</Text>
        </View>

        <DashboardPrimaryButton
          label="Start Lesson"
          icon="play"
          className="mt-8"
          onPress={() => router.push("/modules/continue-lesson" as Href)}
        />
      </DashboardCard>

      <View className="mt-8 flex-row gap-4">
        {dailyPlanStack.footerCards.map((item) => (
          <Pressable key={item.id} className="flex-1" onPress={() => router.push("/modules/continue-lesson" as Href)}>
            <DashboardCard className="min-h-[88px] flex-row items-center gap-4 px-5 py-4 bg-[#F1F6F2]">
              <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-white">
                <MaterialCommunityIcons name={item.icon} size={28} color="#067647" />
              </View>
              <View className="flex-1">
                <Text className="text-[12px] font-bold tracking-[2px] text-muted">{item.eyebrow}</Text>
                <Text className="mt-1 text-[18px] font-bold text-ink">{item.title}</Text>
              </View>
            </DashboardCard>
          </Pressable>
        ))}
      </View>
    </DashboardShell>
  );
}
