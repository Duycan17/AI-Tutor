import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

import { DashboardCard, DashboardShell } from "@/src/components/dashboard-shell";
import { notificationEntry } from "@/src/data/app-data";

export default function NotificationsScreen() {
  return (
    <DashboardShell accessory={{ type: "bell", badge: true }}>
      <DashboardCard className="mx-auto mt-2 w-full max-w-[330px] overflow-hidden rounded-[30px] bg-white">
        <View className="flex-row items-center justify-between bg-[#F1F6F2] px-6 py-5">
          <Text className="text-[20px] font-extrabold text-ink">{notificationEntry.title}</Text>
          <View className="rounded-full bg-[#C8F7D6] px-4 py-2">
            <Text className="text-[14px] font-bold text-brand-700">{notificationEntry.badge}</Text>
          </View>
        </View>

        <View className="gap-8 px-6 py-6">
          {notificationEntry.items.map((item) => (
            <View key={item.id} className="flex-row gap-5">
              <View className="h-20 w-20 items-center justify-center rounded-[22px] bg-[#62F58A]">
                <MaterialCommunityIcons name={item.icon} size={34} color="#075D31" />
              </View>
              <View className="flex-1">
                <Text className="text-[18px] font-extrabold text-ink">{item.title}</Text>
                <Text className="mt-1 text-[17px] leading-7 text-muted">{item.subtitle}</Text>
              </View>
            </View>
          ))}
        </View>

        <Pressable className="pb-6">
          <Text className="text-center text-[18px] font-bold text-brand-700">View all notifications</Text>
        </Pressable>
      </DashboardCard>

      <DashboardCard className="mt-6 bg-white/70 px-6 py-6">
        <Text className="text-[22px] font-extrabold text-ink">{notificationEntry.backgroundCards[0].title}</Text>
        <Text className="mt-1 text-[16px] text-muted">{notificationEntry.backgroundCards[0].subtitle}</Text>
        <MaterialCommunityIcons
          name="leaf"
          size={60}
          color="#85D8A5"
          style={{ position: "absolute", right: 20, bottom: 16 }}
        />
      </DashboardCard>

      <View className="mt-6 flex-row gap-4">
        <DashboardCard className="flex-1 px-5 py-5">
          <MaterialCommunityIcons name="lightning-bolt" size={30} color="#067647" />
          <Text className="mt-8 text-[42px] font-extrabold text-ink">{notificationEntry.backgroundCards[1].title}</Text>
          <Text className="text-[16px] text-muted">{notificationEntry.backgroundCards[1].subtitle}</Text>
        </DashboardCard>
        <DashboardCard className="flex-1 bg-[#E6F0EA] px-5 py-5">
          <MaterialCommunityIcons name="star-circle-outline" size={28} color="#4A5A55" />
          <Text className="mt-8 text-[42px] font-extrabold text-ink">{notificationEntry.backgroundCards[2].title}</Text>
          <Text className="text-[16px] text-muted">{notificationEntry.backgroundCards[2].subtitle}</Text>
        </DashboardCard>
      </View>
    </DashboardShell>
  );
}
