import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { aiExamples } from "@/src/data/app-data";

export default function AiExamplesScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = aiExamples[currentIndex];

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
    >
      <Text className="text-[11px] font-bold tracking-[2px] text-[#3A9A59]">{current.focus}</Text>
      <Text className="mt-2 text-[30px] font-extrabold tracking-[-1px] text-ink">{current.word}</Text>
      <View className="mt-2 flex-row items-center gap-3">
        <View className="rounded-full bg-[#9CC0AF] px-4 py-2">
          <Text className="text-[12px] font-bold text-brand-900">{current.phonetic}</Text>
        </View>
        <MaterialCommunityIcons name="volume-high" size={18} color="#067647" />
      </View>

      <View
        className="mt-6 rounded-[28px] px-5 py-5"
        style={{
          backgroundColor: "#DFFAE7",
          shadowColor: "#067647",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 3,
        }}
      >
        <View className="items-end">
          <Text className="text-[10px] font-bold tracking-[2px] text-[#5BA76F]">AI GENERATED ✦</Text>
        </View>
        <Text className="mt-2 text-[22px] font-medium italic leading-10 text-ink">
          &quot;{current.example}&quot;
        </Text>
        <Text className="mt-6 text-[14px] leading-7 text-[#7B8A84]">{current.translation}</Text>

        <View className="mt-6 flex-row gap-3">
          <Pressable
            onPress={() => router.push("/ai/nuance")}
            className="flex-1 flex-row items-center justify-center gap-2 rounded-[16px] bg-white py-4"
          >
            <MaterialCommunityIcons name="transit-connection-variant" size={16} color="#067647" />
            <Text className="text-[12px] font-bold text-brand-900">Explain{"\n"}Context</Text>
          </Pressable>
          <Pressable
            onPress={() => setCurrentIndex((prev) => (prev + 1) % aiExamples.length)}
            className="flex-1 flex-row items-center justify-center gap-2 rounded-[16px] bg-white py-4"
          >
            <MaterialCommunityIcons name="reload" size={16} color="#067647" />
            <Text className="text-[12px] font-bold text-brand-900">New{"\n"}Example</Text>
          </Pressable>
        </View>
      </View>

      <View className="mt-4 flex-row gap-4">
        <View className="flex-1 rounded-[22px] bg-[#EEF4F0] px-4 py-4">
          <Text className="text-[12px] font-bold text-muted">Etymology</Text>
          <Text className="mt-3 text-[14px] font-semibold leading-6 text-ink">{current.etymology}</Text>
        </View>
        <View className="w-[140px] rounded-[22px] bg-[#EEF4F0] px-4 py-4">
          <Text className="text-[12px] font-bold text-muted">Difficulty</Text>
          <View className="mt-4 flex-row items-center gap-2">
            <MaterialCommunityIcons name="puzzle" size={20} color="#4A5A55" />
            <Text className="text-[16px] font-extrabold text-ink">{current.difficulty}</Text>
          </View>
          <View className="mt-4 h-2 rounded-full bg-[#DDE7E2]">
            <View className="h-2 w-14 rounded-full bg-[#0AA33B]" />
          </View>
        </View>
      </View>

      <View
        className="mt-6 rounded-[28px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <Text className="text-[18px] font-bold text-ink">Usage Nuance</Text>
        <Text className="mt-4 text-[14px] leading-7 text-muted">{current.nuance}</Text>
        <View className="mt-6 flex-row items-center gap-2">
          <HeaderAvatar label="A" subtle />
          <HeaderAvatar label="J" subtle />
          <Text className="text-[10px] font-bold italic text-muted">12 others are studying this word</Text>
        </View>
      </View>
    </FlowScreen>
  );
}
