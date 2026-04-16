import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { aiWeakAnalysis } from "@/src/data/app-data";

export default function WeakAnalysisScreen() {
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
    >
      <Text className="mt-6 text-[10px] font-bold italic tracking-[2px] text-[#5A9D6E]">
        {aiWeakAnalysis.eyebrow}
      </Text>
      <Text className="mt-3 text-[36px] font-extrabold tracking-[-1px] text-ink">
        {aiWeakAnalysis.title}
      </Text>
      <Text className="mt-3 text-[14px] leading-7 text-muted">{aiWeakAnalysis.subtitle}</Text>

      <View className="mt-8 gap-5">
        <View className="rounded-[30px] bg-white/95 px-5 py-5">
          <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#EEF4F0]">
            <MaterialCommunityIcons name="book-open-variant" size={24} color="#60716A" />
          </View>
          <Text className="mt-10 text-[20px] font-bold text-ink">{aiWeakAnalysis.cards[0].title}</Text>
          <Text className="mt-3 text-[12px] leading-6 text-muted">{aiWeakAnalysis.cards[0].subtitle}</Text>
          <View className="mt-8 flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <View className="rounded-full bg-[#DDEEE3] px-2 py-1">
                <Text className="text-[10px] font-bold text-[#2C6F48]">V2</Text>
              </View>
              <View className="rounded-full bg-[#CFF6DA] px-2 py-1">
                <Text className="text-[10px] font-bold text-[#2C6F48]">V3</Text>
              </View>
              <Text className="text-[10px] font-semibold tracking-[1.5px] text-muted">PATTERN DETECTED</Text>
            </View>
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#10A63D]">
              <MaterialCommunityIcons name="flash" size={18} color="#FFFFFF" />
            </View>
          </View>
        </View>

        <View className="rounded-[30px] bg-white/95 px-5 py-5">
          <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#EEF4F0]">
            <MaterialCommunityIcons name="sort-clock-descending" size={24} color="#60716A" />
          </View>
          <Text className="mt-10 text-[20px] font-bold text-ink">{aiWeakAnalysis.cards[1].title}</Text>
          <Text className="mt-3 text-[12px] leading-6 text-muted">{aiWeakAnalysis.cards[1].subtitle}</Text>
          <View className="mt-8 flex-row items-center justify-between">
            <View className="rounded-full bg-[#EEF4F0] px-4 py-2">
              <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">TIMELINE ERROR</Text>
            </View>
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#EEF4F0]">
              <MaterialCommunityIcons name="arrow-right" size={18} color="#60716A" />
            </View>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/review-plan")}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-[16px] font-bold text-white">Generate Practice Plan</Text>
        <MaterialCommunityIcons name="flower-outline" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
