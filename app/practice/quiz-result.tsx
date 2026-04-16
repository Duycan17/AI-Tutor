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
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
    >
      <View className="items-center">
        <Text className="text-center text-[30px] font-extrabold tracking-[-1px] text-ink">
          {quizResult.title}
        </Text>
        <Text className="mt-2 text-center text-[16px] text-muted">{quizResult.subtitle}</Text>
      </View>

      <View
        className="mt-8 items-center rounded-[28px] bg-white/95 px-5 py-8"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="h-40 w-40 items-center justify-center rounded-full border-[8px] border-brand-700">
          <Text className="text-[36px] font-extrabold text-ink">{quizResult.accuracy}%</Text>
          <Text className="text-[10px] font-bold tracking-[2px] text-muted">ACCURACY</Text>
        </View>
      </View>

      <View className="mt-4 flex-row gap-4">
        <View className="flex-1 rounded-[24px] bg-[#EEF4F0] px-4 py-5">
          <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-[#22C55E]">
            <MaterialCommunityIcons name="lightning-bolt" size={22} color="#064E3B" />
          </View>
          <Text className="mt-5 text-[24px] font-bold text-ink">+{quizResult.xp}</Text>
          <Text className="text-[11px] font-bold tracking-[2px] text-muted">XP EARNED</Text>
        </View>
        <View className="flex-1 rounded-[24px] bg-[#EEF4F0] px-4 py-5">
          <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-[#9CC0AF]">
            <MaterialCommunityIcons name="fire" size={22} color="#245244" />
          </View>
          <Text className="mt-5 text-[24px] font-bold text-ink">{quizResult.streak}</Text>
          <Text className="text-[11px] font-bold tracking-[2px] text-muted">DAY STREAK</Text>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/modules/topics")}
        className="mt-8 rounded-[20px] bg-[#0AA33B] py-5"
      >
        <Text className="text-center text-[18px] font-bold text-white">Continue Learning</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/practice/quiz-ready")} className="mt-5 rounded-full bg-white/90 py-4">
        <Text className="text-center text-[16px] font-bold text-brand-900">Review Mistakes</Text>
      </Pressable>
    </FlowScreen>
  );
}
