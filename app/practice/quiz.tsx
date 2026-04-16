import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { quizOverview } from "@/src/data/app-data";

export default function QuizEntryScreen() {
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
    >
      <View className="overflow-hidden rounded-[28px] bg-[#121917] px-5 pb-6 pt-20">
        <View className="absolute -right-8 top-3 h-28 w-28 rounded-full bg-white/90" />
        <View className="absolute left-4 top-8 rounded-full bg-[#62F58A] px-4 py-2">
          <Text className="text-[11px] font-bold tracking-[2px] text-brand-900">{quizOverview.module}</Text>
        </View>
        <Text className="mt-2 text-[18px] font-extrabold leading-8 text-white">
          Advanced Verb{"\n"}Mastery
        </Text>
      </View>

      <View className="mt-4 flex-row gap-4">
        {quizOverview.items.map((item) => (
          <View key={item.label} className="flex-1 rounded-[22px] bg-[#EEF4F0] px-4 py-4">
            <MaterialCommunityIcons name={item.icon} size={20} color="#067647" />
            <Text className="mt-4 text-[13px] font-semibold text-ink">{item.label}</Text>
            <Text className="mt-1 text-[14px] leading-6 text-muted">{item.caption}</Text>
          </View>
        ))}
      </View>

      <View
        className="mt-5 rounded-[28px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <Text className="text-[18px] font-bold text-ink">Quiz Description</Text>
        <Text className="mt-4 text-[14px] leading-7 text-muted">{quizOverview.description}</Text>

        <View className="mt-5 gap-4">
          {quizOverview.rewards.map((reward, index) => (
            <View key={reward} className="flex-row items-center gap-3">
              <View className="h-9 w-9 items-center justify-center rounded-full bg-[#DFFAE7]">
                <MaterialCommunityIcons
                  name={index === 0 ? "medal-outline" : "seal-variant"}
                  size={18}
                  color="#067647"
                />
              </View>
              <Text className="text-[14px] font-medium text-ink">{reward}</Text>
            </View>
          ))}
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/quiz-ready")}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-[18px] font-bold text-white">Start Quiz</Text>
        <MaterialCommunityIcons name="arrow-right" size={20} color="#FFFFFF" />
      </Pressable>

      <Text className="mt-4 text-center text-[11px] font-medium text-muted">
        {quizOverview.footnote}
      </Text>
    </FlowScreen>
  );
}
