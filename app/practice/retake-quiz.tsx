import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { retakeQuiz } from "@/src/data/app-data";

export default function RetakeQuizScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-canvas px-6 pb-8 pt-12">
      <Pressable onPress={() => router.back()}>
        <MaterialCommunityIcons name="close" size={24} color="#3B4A45" />
      </Pressable>

      <View className="mt-10 h-72 overflow-hidden rounded-[28px] bg-[#D8E1D0]">
        <View className="absolute inset-0 bg-[#8AAA50]/30" />
        <View className="absolute bottom-8 left-0 right-0 h-20 rounded-t-full bg-[#6B442A]" />
        <View className="absolute bottom-16 left-8 h-8 w-32 rotate-[20deg] bg-[#EDF0E9]" />
        <View className="absolute bottom-16 right-8 h-8 w-32 rotate-[-20deg] bg-[#EDF0E9]" />
        <View className="absolute left-[150px] top-[118px] h-12 w-12 rotate-[20deg] bg-[#63B342]" />
        <View className="absolute left-[170px] top-[110px] h-10 w-10 rotate-[-15deg] bg-[#4F9D32]" />
      </View>

      <Text className="mt-12 text-center text-[36px] font-extrabold tracking-[-1px] text-ink">
        {retakeQuiz.title}
      </Text>
      <Text className="mt-3 text-center text-[16px] text-muted">{retakeQuiz.subtitle}</Text>

      <View className="mt-6 self-center rounded-full bg-[#DDEEE3] px-5 py-3">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons name="lightbulb-on-outline" size={14} color="#60716A" />
          <Text className="text-[12px] font-bold tracking-[1.5px] text-muted">
            {retakeQuiz.badge}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/timed-quiz-question")}
        className="mt-12 rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-center text-[18px] font-bold text-white">Retake Quiz</Text>
      </Pressable>
      <Pressable
        onPress={() => router.push("/(tabs)/modules")}
        className="mt-5 rounded-[18px] border border-[#E7EDE9] bg-white/90 py-5"
      >
        <Text className="text-center text-[16px] font-bold text-[#0E8D4B]">Back to Home</Text>
      </Pressable>
    </View>
  );
}
