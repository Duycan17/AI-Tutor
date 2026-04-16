import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { listeningSeries } from "@/src/data/app-data";

export default function ListeningSeriesScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" subtle />}
        />
      }
    >
      <View className="mt-12 gap-2">
        <Text className="text-[12px] font-semibold tracking-[2px] text-muted">
          {listeningSeries.eyebrow}
        </Text>
        <Text className="text-[30px] font-bold tracking-[-1px] text-ink">
          {listeningSeries.heading}
        </Text>
        <View className="mt-2 h-1.5 w-16 rounded-full bg-[#0E8D4B]" />
      </View>

      <Pressable
        className="mt-8 rounded-[30px] bg-white/95 px-5 py-5"
        onPress={() => router.push(listeningSeries.current.route)}
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-start justify-between">
          <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#A7C4AF]">
            <MaterialCommunityIcons name="play-circle" size={26} color="#245244" />
          </View>
          <View className="rounded-full bg-[#62F58A] px-4 py-2">
            <Text className="text-[10px] font-bold tracking-[1.5px] text-[#198A52]">CURRENT</Text>
          </View>
        </View>

        <Text className="mt-10 text-[18px] font-bold text-ink">{listeningSeries.current.title}</Text>
        <Text className="mt-2 text-[14px] text-muted">{listeningSeries.current.subtitle}</Text>

        <View className="mt-5 flex-row gap-4">
          {listeningSeries.current.meta.map((item, index) => (
            <View key={item} className="flex-row items-center gap-2">
              <MaterialCommunityIcons
                name={index === 0 ? "clock-outline" : "signal"}
                size={14}
                color="#0E8D4B"
              />
              <Text className="text-[11px] font-medium text-muted">{item}</Text>
            </View>
          ))}
        </View>
      </Pressable>

      <View className="mt-5 gap-4">
        {listeningSeries.items.map((item) => (
          <Pressable
            key={item.id}
            className="flex-row items-center rounded-[22px] bg-[#EEF4F0] px-4 py-4"
            onPress={!item.locked ? () => router.push("/practice/audio-player") : undefined}
          >
            <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-[#E5ECE8]">
              <MaterialCommunityIcons
                name={item.locked ? "lock-outline" : "file-document-outline"}
                size={20}
                color="#87938E"
              />
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-[14px] font-bold text-ink">{item.title}</Text>
              <Text className="mt-1 text-[10px] text-muted">{item.meta.join(" • ")}</Text>
            </View>
            <MaterialCommunityIcons
              name={item.locked ? "lock-outline" : "chevron-right"}
              size={20}
              color="#A6B1AC"
            />
          </Pressable>
        ))}
      </View>

      <View className="mt-7 flex-row items-center rounded-[26px] bg-[#E3F4E9] px-5 py-5">
        <View className="h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#0E8D4B]">
          <Text className="text-[10px] font-bold text-[#0E8D4B]">72%</Text>
        </View>
        <View className="ml-4">
          <Text className="text-[12px] font-bold text-ink">Immersion Goal</Text>
          <Text className="text-[11px] text-muted">34 minutes remaining today</Text>
        </View>
      </View>
    </FlowScreen>
  );
}
