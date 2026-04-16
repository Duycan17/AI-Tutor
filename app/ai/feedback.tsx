import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { speakingFeedbackDetail } from "@/src/data/app-data";

export default function AiFeedbackScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title="Verdant Scholar"
          leftIcon="close"
          onLeftPress={() => router.back()}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-6 h-48 w-48 items-center justify-center rounded-full border-[7px] border-[#0E8D4B] bg-white/90">
        <Text className="text-[48px] font-extrabold tracking-[-1.5px] text-ink">
          {speakingFeedbackDetail.fluency}%
        </Text>
        <Text className="text-[12px] font-semibold tracking-[2px] text-muted">FLUENCY</Text>
      </View>

      <Text className="mt-8 text-[24px] font-bold text-ink">{speakingFeedbackDetail.title}</Text>
      <Text className="mt-2 text-[14px] text-muted">{speakingFeedbackDetail.subtitle}</Text>

      <View
        className="mt-8 w-full rounded-[30px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <Text className="text-[12px] font-bold tracking-[2px] text-muted">PHONEME ANALYSIS</Text>

        <View className="mt-4 flex-row flex-wrap items-center gap-4">
          <Text className="border-b-[4px] border-[#198A52] pb-1 text-[30px] font-bold text-[#198A52]">
            {speakingFeedbackDetail.phonemes[0]}
          </Text>
          <Text className="border-b-[4px] border-[#198A52] pb-1 text-[30px] font-bold text-[#198A52]">
            {speakingFeedbackDetail.phonemes[1]}
          </Text>
          <Text className="border-b-[4px] border-[#E25353] pb-1 text-[30px] font-extrabold text-[#D63232]">
            {speakingFeedbackDetail.phonemes[2]}
          </Text>
        </View>

        <View className="mt-6 rounded-[22px] bg-[#EEF4F0] px-4 py-4">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-[14px] bg-[#A7C4AF]">
              <MaterialCommunityIcons name="lightbulb-on-outline" size={20} color="#245244" />
            </View>
            <View className="flex-1">
              <Text className="text-[14px] font-bold text-ink">{speakingFeedbackDetail.tipTitle}</Text>
              <Text className="mt-1 text-[12px] leading-5 text-muted">
                {speakingFeedbackDetail.tipCopy}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/recording")}
        className="mt-8 w-full flex-row items-center justify-center gap-2 rounded-[18px] bg-[#10A63D] py-5"
      >
        <MaterialCommunityIcons name="microphone" size={18} color="#FFFFFF" />
        <Text className="text-[16px] font-bold text-white">Try Again</Text>
      </Pressable>

      <Pressable
        onPress={() => router.push("/practice/speaking-summary")}
        className="mt-4 w-full rounded-[18px] border border-[#E7EDE9] bg-white/90 py-5"
      >
        <Text className="text-center text-[16px] font-bold text-[#0E8D4B]">Continue Lesson</Text>
      </Pressable>
    </FlowScreen>
  );
}
