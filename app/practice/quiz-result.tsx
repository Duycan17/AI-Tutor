import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { quizResult } from "@/src/data/app-data";

export default function QuizResultScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="Verdant Scholar"
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-8 h-56 w-56 items-center justify-center rounded-full border-[8px] border-[#0E8D4B]">
        <Text className="text-[60px] font-extrabold tracking-[-2px] text-ink">{quizResult.score}</Text>
        <Text className="text-[14px] font-semibold tracking-[2px] text-muted">SCORE</Text>
      </View>

      <View className="mt-10 flex-row gap-4">
        <View className="w-[96px] rounded-[20px] bg-[#EEF4F0] px-4 py-5">
          <MaterialCommunityIcons name="timer-outline" size={20} color="#0E8D4B" />
          <Text className="mt-4 text-[18px] font-bold text-ink">{quizResult.time}</Text>
          <Text className="text-[10px] font-medium tracking-[1.5px] text-muted">TIME</Text>
        </View>
        <View className="w-[96px] rounded-[20px] bg-[#EEF4F0] px-4 py-5">
          <MaterialCommunityIcons name="star-circle-outline" size={20} color="#0E8D4B" />
          <Text className="mt-4 text-[18px] font-bold text-ink">+{quizResult.xp}</Text>
          <Text className="text-[10px] font-medium tracking-[1.5px] text-muted">XP</Text>
        </View>
        <View className="w-[96px] rounded-[20px] bg-[#EEF4F0] px-4 py-5">
          <MaterialCommunityIcons name="speedometer" size={20} color="#0E8D4B" />
          <Text className="mt-4 text-[18px] font-bold text-ink">{quizResult.accuracy}</Text>
          <Text className="text-[10px] font-medium tracking-[1.5px] text-muted">ACCURACY</Text>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/weak-analysis")}
        className="mt-10 w-full rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-center text-[16px] font-bold text-white">Review Errors</Text>
      </Pressable>
      <Pressable
        onPress={() => router.push("/practice/review-plan")}
        className="mt-4 w-full rounded-[18px] border border-[#E7EDE9] bg-white/90 py-5"
      >
        <Text className="text-center text-[16px] font-bold text-[#0E8D4B]">Continue Learning</Text>
      </Pressable>
    </FlowScreen>
  );
}
