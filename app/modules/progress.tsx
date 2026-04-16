import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { DashboardCard, DashboardShell } from "@/src/components/dashboard-shell";
import { progressSnapshot } from "@/src/data/app-data";

export default function ProgressScreen() {
  return (
    <DashboardShell accessory={{ type: "avatar", label: "JL" }}>
      <Text className="text-[14px] font-bold tracking-[2.5px] text-brand-900">
        {progressSnapshot.eyebrow}
      </Text>
      <Text className="mt-4 text-[52px] font-extrabold leading-[52px] tracking-[-1.8px] text-ink">
        {progressSnapshot.title}
      </Text>

      <View className="mt-8 flex-row gap-4">
        <DashboardCard className="flex-1 items-center px-5 py-6">
          <MaterialCommunityIcons name="fire" size={40} color="#067647" />
          <Text className="mt-4 text-[42px] font-extrabold text-ink">{progressSnapshot.streak}</Text>
          <Text className="text-[16px] text-muted">Day Streak</Text>
        </DashboardCard>
        <DashboardCard className="flex-1 items-center px-5 py-6">
          <MaterialCommunityIcons name="star-circle" size={40} color="#067647" />
          <Text className="mt-4 text-[42px] font-extrabold text-ink">{progressSnapshot.xp}</Text>
          <Text className="text-[16px] text-muted">XP Earned</Text>
        </DashboardCard>
      </View>

      <DashboardCard className="mt-8 bg-[#F1F6F2] px-6 py-6">
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="text-[22px] font-extrabold text-ink">Weekly Activity</Text>
            <Text className="mt-2 text-[16px] text-muted">Consistent growth since Monday</Text>
          </View>
          <View className="rounded-full bg-brand-100 px-4 py-2">
            <Text className="text-[15px] font-extrabold text-brand-700">{progressSnapshot.weeklyGain}</Text>
          </View>
        </View>

        <View className="mt-8 flex-row items-end justify-between">
          {progressSnapshot.days.map((day) => (
            <View key={day.id} className="items-center">
              <View
                className={`w-11 rounded-full ${
                  day.active === "strong"
                    ? "bg-brand-700"
                    : day.active
                      ? "bg-[#43C96D]"
                      : "bg-[#DDE4DF]"
                }`}
                style={{ height: 220 * day.value + 30 }}
              />
              <Text
                className={`mt-4 text-[13px] font-bold ${
                  day.active === "strong" ? "text-brand-700" : "text-muted"
                }`}
              >
                {day.id}
              </Text>
            </View>
          ))}
        </View>
      </DashboardCard>
    </DashboardShell>
  );
}
