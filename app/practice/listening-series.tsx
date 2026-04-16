import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { listeningSeries } from "@/src/data/app-data";

export default function ListeningSeriesScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" avatarLabel="EF" />}>
      <View className="gap-3">
        <Text className="text-sm font-semibold tracking-[3px] text-muted">
          {listeningSeries.eyebrow}
        </Text>
        <Text className="text-[44px] font-extrabold leading-[46px] tracking-[-2px] text-ink">
          {listeningSeries.heading}
        </Text>
      </View>

      <Pressable className="mt-8" onPress={() => router.push(listeningSeries.current.route)}>
        <SoftCard className="rounded-[32px] bg-[#F3F8F5]">
          <View className="self-start rounded-full bg-brand-100 px-4 py-2">
            <Text className="text-[11px] font-bold tracking-[2px] text-brand-900">CURRENT</Text>
          </View>
          <Text className="mt-5 text-[26px] font-extrabold leading-9 text-ink">
            {listeningSeries.current.title}
          </Text>
          <Text className="mt-2 text-lg leading-7 text-muted">
            {listeningSeries.current.subtitle}
          </Text>
          <View className="mt-5 flex-row gap-3">
            {listeningSeries.current.meta.map((item) => (
              <View key={item} className="rounded-full bg-white px-4 py-2">
                <Text className="font-semibold text-brand-900">{item}</Text>
              </View>
            ))}
          </View>
        </SoftCard>
      </Pressable>

      <View className="mt-6 gap-4">
        {listeningSeries.items.map((item) => (
          <SoftCard key={item.id} className="flex-row items-center gap-4 rounded-[28px] p-5">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-brand-100">
              <MaterialCommunityIcons name="headphones" size={24} color="#067647" />
            </View>
            <View className="flex-1 gap-1">
              <Text className="text-[18px] font-extrabold text-ink">{item.title}</Text>
              <Text className="text-sm text-muted">{item.meta.join(" • ")}</Text>
            </View>
          </SoftCard>
        ))}
      </View>

      <SoftCard className="mt-8 flex-row items-center justify-between rounded-[28px] bg-[#F3F8F5] p-5">
        <View className="flex-1 gap-1">
          <Text className="text-[20px] font-extrabold text-ink">Immersion Goal</Text>
          <Text className="text-base text-muted">34 minutes remaining today</Text>
        </View>
        <Text className="text-[28px] font-extrabold text-brand-700">72%</Text>
      </SoftCard>

      <PillButton
        label="Open Current Lesson"
        className="mt-8"
        onPress={() => router.push("/practice/listening-question")}
      />
    </ScreenShell>
  );
}
