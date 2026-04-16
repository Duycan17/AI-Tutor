import { Pressable, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { confidenceRating } from "@/src/data/app-data";

export default function ConfidenceRatingScreen() {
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
      contentClassName="items-center"
    >
      <View className="mt-24 h-64 w-64 rounded-full border-[10px] border-[#E6F5EA]/70" />
      <View className="absolute left-[-30px] top-[470px] h-64 w-64 rounded-full border-[10px] border-[#E6F5EA]/70" />

      <Text className="mt-12 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {confidenceRating.title}
      </Text>
      <Text className="mt-3 text-[16px] text-muted">{confidenceRating.subtitle}</Text>

      <View className="mt-10 flex-row gap-3">
        {[1, 2, 3, 4, 5].map((value) => {
          const selected = value === confidenceRating.selected;
          return (
            <View
              key={value}
              className={`h-20 w-14 items-center justify-center rounded-[16px] ${
                selected ? "border border-[#DDEEE3] bg-white" : "bg-[#EEF4F0]"
              }`}
              style={
                selected
                  ? {
                      shadowColor: "#0E8D4B",
                      shadowOpacity: 0.12,
                      shadowRadius: 12,
                      shadowOffset: { width: 0, height: 8 },
                      elevation: 3,
                    }
                  : undefined
              }
            >
              <Text className={`text-[24px] font-bold ${selected ? "text-[#0E8D4B]" : "text-[#3B4A45]"}`}>
                {value}
              </Text>
              {value === 1 ? <Text className="text-[9px] font-bold text-[#C0C9C4]">GUESS</Text> : null}
              {value === 5 ? <Text className="text-[9px] font-bold text-[#0E8D4B]">SURE</Text> : null}
            </View>
          );
        })}
      </View>

      <View className="mt-8 w-full rounded-[24px] bg-white/95 px-5 py-5">
        <View className="flex-row items-center gap-4">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-[#DDEEE3]">
            <MaterialCommunityIcons name="head-cog-outline" size={20} color="#2C6F48" />
          </View>
          <View>
            <Text className="text-[14px] font-semibold text-ink">{confidenceRating.insightTitle}</Text>
            <Text className="mt-1 text-[12px] leading-5 text-muted">
              {confidenceRating.insightCopy}
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/quiz-result")}
        className="mt-12 w-full rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-center text-[18px] font-bold text-white">Confirm Answer</Text>
      </Pressable>
      <Pressable onPress={() => router.push("/practice/quiz-result")} className="mt-8">
        <Text className="text-[14px] font-semibold text-muted">Skip rating</Text>
      </Pressable>
    </FlowScreen>
  );
}
