import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import { Pressable, Text, View } from "react-native";

import {
  DashboardCard,
  DashboardGradientCard,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { recentWords } from "@/src/data/app-data";

export default function RecentWordsScreen() {
  const router = useRouter();

  return (
    <DashboardShell accessory={{ type: "avatar", label: "U" }}>
      <View className="flex-row items-end justify-between">
        <View className="flex-1 pr-4">
          <Text className="text-[46px] font-extrabold tracking-[-1.6px] text-ink">
            {recentWords.title}
          </Text>
        </View>
        <Pressable onPress={() => router.push("/modules/recent-words" as Href)}>
          <Text className="text-[17px] font-bold text-brand-700">View all</Text>
        </Pressable>
      </View>

      <Text className="mt-4 text-[18px] leading-8 text-muted">{recentWords.subtitle}</Text>

      <View className="mt-8 gap-4">
        {recentWords.items.map((item) => (
          <DashboardCard
            key={item.id}
            className={`flex-row items-center gap-5 px-6 py-5 ${
              item.highlighted ? "border border-brand-100 bg-white" : "bg-[#F1F6F2]"
            }`}
          >
            <View
              className={`h-16 w-16 items-center justify-center rounded-[20px] ${
                item.highlighted ? "bg-brand-700" : "bg-[#9AC3B0]"
              }`}
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={30}
                color={item.highlighted ? "#FFFFFF" : "#20483A"}
              />
            </View>
            <View className="flex-1">
              <Text className="text-[20px] font-extrabold text-ink">{item.title}</Text>
              <Text className="text-[15px] font-bold tracking-[1.6px] text-muted">{item.type}</Text>
            </View>
            {item.state === "done" ? (
              <View className="h-11 w-11 items-center justify-center rounded-full bg-brand-700">
                <MaterialCommunityIcons name="check" size={22} color="#FFFFFF" />
              </View>
            ) : (
              <View className="h-11 w-11 items-center justify-center rounded-full bg-[#F4A100]">
                <MaterialCommunityIcons name="dots-horizontal" size={22} color="#FFFFFF" />
              </View>
            )}
          </DashboardCard>
        ))}
      </View>

      <DashboardGradientCard className="mt-10 px-6 py-6">
        <Text className="text-[14px] font-bold tracking-[2.5px] text-white/80">
          {recentWords.badgeTitle}
        </Text>
        <Text className="mt-4 max-w-[280px] text-[24px] font-extrabold leading-9 text-white">
          {recentWords.badgeCopy}
        </Text>
        <View className="mt-6 self-start rounded-[14px] bg-[#2BD665] px-4 py-3">
          <Text className="text-[16px] font-bold text-brand-900">{recentWords.badgeMeta}</Text>
        </View>
      </DashboardGradientCard>
    </DashboardShell>
  );
}
