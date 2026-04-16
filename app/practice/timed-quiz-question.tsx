import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { timedQuizQuestion } from "@/src/data/app-data";

export default function TimedQuizQuestionScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-canvas px-5 pb-6 pt-12">
      <View className="flex-row items-center justify-between">
        <Pressable onPress={() => router.back()}>
          <MaterialCommunityIcons name="close" size={24} color="#3B4A45" />
        </Pressable>
        <View className="flex-row items-center gap-2 rounded-full bg-[#F3F6F4] px-4 py-3">
          <MaterialCommunityIcons name="timer-outline" size={18} color="#0E8D4B" />
          <Text className="text-[16px] font-bold text-[#3B4A45]">{timedQuizQuestion.timer}</Text>
        </View>
        <MaterialCommunityIcons name="dots-vertical" size={22} color="#3B4A45" />
      </View>

      <Text className="mt-12 text-[11px] font-bold tracking-[1.5px] text-muted">
        {timedQuizQuestion.eyebrow}
      </Text>
      <Text className="mt-2 text-[24px] font-extrabold tracking-[-0.8px] text-ink">
        {timedQuizQuestion.title}
      </Text>

      <View className="mt-8 rounded-[30px] bg-white/95 px-6 py-6">
        <Text className="text-[16px] leading-9 text-muted">{timedQuizQuestion.prompt}</Text>
        <Text className="mt-8 text-[20px] font-medium leading-10 text-ink">
          &quot;Yesterday, after the rain had{"\n"}stopped, the gardener{" "}
          <Text className="text-[#0E8D4B]">_______</Text> the lilies.&quot;
        </Text>
      </View>

      <View className="mt-8 gap-4">
        {timedQuizQuestion.options.map((option) => {
          const selected = option === timedQuizQuestion.selected;
          return (
            <Pressable
              key={option}
              className={`self-start rounded-[16px] border px-5 py-4 ${
                selected ? "border-[#0E8D4B] bg-[#E6F5EA]" : "border-transparent bg-white/95"
              }`}
            >
              <View className="flex-row items-center gap-4">
                <Text className={`text-[16px] ${selected ? "font-bold text-[#0E8D4B]" : "font-semibold text-ink"}`}>
                  {option}
                </Text>
                <View className={`h-7 w-7 rounded-full border ${selected ? "border-[#0E8D4B] bg-[#0E8D4B]" : "border-[#CBD6D1]"}`}>
                  {selected ? (
                    <MaterialCommunityIcons name="check" size={18} color="#FFFFFF" style={{ margin: 3 }} />
                  ) : null}
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View className="mt-auto">
        <View className="mb-4 h-2 rounded-full bg-[#DCE4E0]">
          <View className="h-2 w-[64%] rounded-full bg-[#0E8D4B]" />
        </View>
        <View className="flex-row items-center justify-between">
          <Text className="text-[11px] font-bold tracking-[1.5px] text-muted">
            {timedQuizQuestion.progress}
          </Text>
          <Pressable
            onPress={() => router.push("/practice/confidence-rating")}
            className="rounded-[14px] bg-[#10A63D] px-8 py-4"
          >
            <Text className="text-[16px] font-bold text-white">Submit</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
