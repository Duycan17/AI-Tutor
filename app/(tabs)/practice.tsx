import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { Pressable, Text, View } from "react-native";

import {
  DashboardCard,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { quickPracticeItems } from "@/src/data/app-data";

export default function PracticeScreen() {
  const router = useRouter();
  const practiceRows = [quickPracticeItems.slice(0, 2), quickPracticeItems.slice(2, 4)];

  return (
    <DashboardShell accessory={{ type: "avatar", label: "EF" }}>
      <View className="gap-4">
        <Text className="text-[50px] font-extrabold leading-[50px] tracking-[-1.8px] text-ink">
          Ready to flow?
        </Text>
        <Text className="text-[18px] leading-8 text-muted">
          Pick a quick focus for your session.
        </Text>
      </View>

      <View className="mt-8 gap-4">
        {practiceRows.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row gap-4">
            {row.map((item) => (
              <Pressable
                key={item.id}
                className="flex-1"
                onPress={() => router.push(item.route)}
              >
                <DashboardCard
                  className={`justify-between p-5 ${
                    item.id === "oral" ? "min-h-[170px] bg-brand-700" : "min-h-[152px] bg-[#EEF5F1]"
                  }`}
                >
                  <View
                    className={`h-16 w-16 items-center justify-center rounded-[20px] ${
                      item.id === "oral" ? "bg-white/20" : item.id === "audio" || item.id === "rules" ? "bg-[#62F58A]" : "bg-brand-100"
                    }`}
                  >
                    <MaterialCommunityIcons
                      name={item.icon}
                      size={30}
                      color={item.id === "oral" ? "#FFFFFF" : "#067647"}
                    />
                  </View>
                  <View className="gap-2">
                    <Text className={`text-[11px] font-bold tracking-[2px] ${item.id === "oral" ? "text-white/75" : "text-muted"}`}>
                      {item.eyebrow}
                    </Text>
                    <Text className={`text-[22px] font-extrabold leading-7 ${item.id === "oral" ? "text-white" : "text-ink"}`}>
                      {item.title}
                    </Text>
                  </View>
                </DashboardCard>
              </Pressable>
            ))}
          </View>
        ))}
      </View>

      <DashboardCard className="mt-8 overflow-hidden px-6 py-6">
        <View className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-brand-900/10" />
        <Text className="max-w-[240px] text-[28px] font-extrabold leading-10 text-ink">
          Weekly Digest: Business Idioms
        </Text>
        <Text className="mt-4 max-w-[220px] text-lg leading-8 text-muted">
          Master the language of the boardroom in just 10 minutes.
        </Text>
        <Pressable
          className="mt-6 flex-row items-center gap-2 self-start"
          onPress={() => router.push("/modules/recent-words" as Href)}
        >
          <Text className="text-base font-bold text-brand-900">Read more</Text>
          <MaterialCommunityIcons name="arrow-right" size={18} color="#064E3B" />
        </Pressable>
      </DashboardCard>
    </DashboardShell>
  );
}
