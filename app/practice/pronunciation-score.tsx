import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { pronunciationScore } from "@/src/data/app-data";

export default function PronunciationScoreScreen() {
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
      <View className="mt-6 h-[220px] w-[220px] items-center justify-center rounded-full border-[14px] border-white bg-white/90">
        <View className="h-[170px] w-[170px] items-center justify-center rounded-full border-[8px] border-[#0E8D4B]">
          <Text className="text-[60px] font-extrabold tracking-[-2px] text-ink">
            {pronunciationScore.accuracy}%
          </Text>
          <Text className="text-[14px] font-semibold tracking-[2px] text-muted">ACCURACY</Text>
        </View>
      </View>

      <Text className="mt-8 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {pronunciationScore.title}
      </Text>
      <Text className="mt-3 max-w-[290px] text-center text-[16px] leading-8 text-muted">
        Your accent is becoming more{"\n"}natural. Focus on the{" "}
        <Text className="font-bold text-[#0E8D4B]">r-vowels</Text> in the{"\n"}next session.
      </Text>

      <View className="mt-10 w-full rounded-[26px] bg-[#EEF4F0] px-5 py-5">
        <View className="flex-row items-center gap-4">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-[#A7C4AF]">
            <MaterialCommunityIcons name="star-four-points" size={20} color="#245244" />
          </View>
          <View className="flex-1">
            <Text className="text-[14px] font-bold text-ink">
              {pronunciationScore.milestoneTitle}
            </Text>
            <Text className="mt-1 text-[12px] leading-5 text-muted">
              {pronunciationScore.milestoneCopy}
            </Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#0E8D4B" />
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/ai/feedback")}
        className="mt-12 w-full rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-center text-[18px] font-bold text-white">Continue Learning</Text>
      </Pressable>
    </FlowScreen>
  );
}
