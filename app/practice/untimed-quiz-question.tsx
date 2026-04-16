import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { untimedQuizQuestion } from "@/src/data/app-data";

export default function UntimedQuizQuestionScreen() {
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
      <Text className="text-[10px] font-semibold tracking-[2px] text-muted">
        {untimedQuizQuestion.lesson}
      </Text>
      <View className="mt-8 w-full flex-row items-start justify-between">
        <View>
          <Text className="text-[12px] font-semibold tracking-[1.5px] text-muted">
            {untimedQuizQuestion.eyebrow}
          </Text>
          <Text className="mt-2 text-[24px] font-extrabold text-[#0E8D4B]">
            {untimedQuizQuestion.title}
          </Text>
        </View>
        <View className="h-16 w-16 items-center justify-center rounded-full border-[4px] border-[#0E8D4B]">
          <Text className="text-[12px] font-bold text-[#0E8D4B]">{untimedQuizQuestion.progress}%</Text>
        </View>
      </View>

      <Text className="mt-10 w-full text-[20px] leading-10 text-ink">
        He <Text className="text-[#0E8D4B]">____</Text> (finish) his work{"\n"}before the meeting.
      </Text>

      <View className="mt-8 w-full gap-4">
        {untimedQuizQuestion.options.map((option) => {
          const selected = option.correct;
          return (
            <Pressable
              key={option.id}
              onPress={() => router.push("/practice/hint-state")}
              className={`flex-row items-center rounded-[20px] px-5 py-5 ${selected ? "bg-[#CFF6DA]" : "bg-[#EEF4F0]"}`}
            >
              <View className={`h-10 w-10 items-center justify-center rounded-[10px] ${selected ? "bg-[#0E8D4B]" : "bg-[#DDE4E0]"}`}>
                <Text className={`text-[14px] font-bold ${selected ? "text-white" : "text-muted"}`}>{option.id}</Text>
              </View>
              <Text className="ml-5 text-[18px] font-semibold text-ink">{option.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={() => router.push("/practice/hint-state")}
        className="mt-10 w-full flex-row items-center justify-center gap-2 rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-[18px] font-bold text-white">Check Answer</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
      </Pressable>

      <Text className="mt-6 text-[11px] font-medium tracking-[1.5px] text-[#C0C9C4]">
        UNTIMED LEARNING SESSION
      </Text>
    </FlowScreen>
  );
}
