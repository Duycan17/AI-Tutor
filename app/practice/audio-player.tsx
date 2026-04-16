import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { audioPlayer } from "@/src/data/app-data";

export default function AudioPlayerScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-6 h-[220px] w-[220px] overflow-hidden rounded-[34px] bg-[#173528]">
        <View className="absolute -left-6 top-0 h-[220px] w-[260px] rotate-[-8deg] rounded-[40px] bg-[#B7F9CF]/20" />
        <View className="absolute -left-3 top-2 h-[210px] w-[250px] rounded-[40px] bg-[#69C48C]/10" />
        <View className="absolute inset-0">
          {Array.from({ length: 8 }).map((_, i) => (
            <View
              key={i}
              className="absolute rounded-full"
              style={{
                left: -30 + i * 28,
                top: 20 + (i % 2) * 10,
                width: 180,
                height: 180,
                borderWidth: 18,
                borderColor: i === 4 ? "rgba(225,255,234,0.8)" : "rgba(30,74,58,0.7)",
              }}
            />
          ))}
        </View>
      </View>

      <Text className="mt-10 text-center text-[24px] font-bold tracking-[-0.8px] text-ink">
        {audioPlayer.title}
      </Text>
      <Text className="mt-2 text-center text-[16px] text-muted">{audioPlayer.subtitle}</Text>

      <View className="mt-10 flex-row items-end gap-[8px]">
        {[22, 34, 18, 40, 24, 32, 14, 28, 20, 26, 16, 30, 18, 12, 24].map((height, index) => (
          <View
            key={index}
            className={`w-[4px] rounded-full ${index < 8 ? "bg-[#0E8D4B]" : "bg-[#CAD4CF]"}`}
            style={{ height: height * 2 }}
          />
        ))}
      </View>

      <View className="mt-10 flex-row items-center justify-center gap-6">
        <MaterialCommunityIcons name="rewind-10" size={22} color="#4B5A55" />
        <MaterialCommunityIcons name="skip-previous" size={24} color="#4B5A55" />
        <Pressable
          onPress={() => router.push("/practice/listening-question")}
          className="h-20 w-20 items-center justify-center rounded-full bg-[#10A63D]"
          style={{
            shadowColor: "#0E8D4B",
            shadowOpacity: 0.2,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 10 },
            elevation: 6,
          }}
        >
          <MaterialCommunityIcons name="pause" size={34} color="#FFFFFF" />
        </Pressable>
        <MaterialCommunityIcons name="skip-next" size={24} color="#4B5A55" />
        <MaterialCommunityIcons name="fast-forward-30" size={22} color="#4B5A55" />
      </View>

      <View className="mt-10 flex-row gap-4">
        <View className="flex-row items-center gap-2 rounded-full bg-[#EEF4F0] px-5 py-3">
          <MaterialCommunityIcons name="card-text-outline" size={18} color="#7A8782" />
          <Text className="text-[14px] font-semibold text-muted">Transcript</Text>
        </View>
        <View className="flex-row items-center gap-2 rounded-full bg-[#EEF4F0] px-5 py-3">
          <MaterialCommunityIcons name="speedometer" size={18} color="#7A8782" />
          <Text className="text-[14px] font-semibold text-muted">{audioPlayer.speed}</Text>
        </View>
      </View>
    </FlowScreen>
  );
}
