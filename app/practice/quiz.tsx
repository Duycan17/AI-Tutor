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
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
      contentClassName="items-center"
    >
      <Text className="mt-20 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {quizOverview.title}
      </Text>
      <Text className="mt-3 text-center text-[16px] text-muted">{quizOverview.subtitle}</Text>

      <View className="mt-10 w-full gap-5">
        {quizOverview.modes.map((mode) => (
          <Pressable
            key={mode.id}
            onPress={() => router.push(mode.route)}
            className={`rounded-[28px] px-5 py-5 ${mode.featured ? "bg-[#10A63D]" : "bg-white/95"}`}
            style={{
              shadowColor: mode.featured ? "#0E8D4B" : "#064E3B",
              shadowOpacity: mode.featured ? 0.16 : 0.08,
              shadowRadius: 18,
              shadowOffset: { width: 0, height: 12 },
              elevation: 4,
            }}
          >
            <View className="flex-row items-center">
              <View className={`h-14 w-14 items-center justify-center rounded-[18px] ${mode.featured ? "bg-white/15" : "bg-[#E6F5EA]"}`}>
                <MaterialCommunityIcons
                  name={mode.icon}
                  size={24}
                  color={mode.featured ? "#FFFFFF" : "#0E8D4B"}
                />
              </View>
              <View className="ml-4 flex-1">
                <Text className={`text-[18px] font-bold ${mode.featured ? "text-white" : "text-ink"}`}>
                  {mode.title}
                </Text>
                <Text className={`mt-1 text-[12px] font-bold tracking-[1.5px] ${mode.featured ? "text-white/70" : "text-muted"}`}>
                  {mode.subtitle}
                </Text>
              </View>
              {!mode.featured ? (
                <MaterialCommunityIcons name="chevron-right" size={24} color="#9CCBAA" />
              ) : (
                <MaterialCommunityIcons name="sparkles" size={20} color="#BFF8D0" />
              )}
            </View>
          </Pressable>
        ))}
      </View>

      <View className="mt-12 flex-row items-center rounded-full bg-[#EEF4F0] px-5 py-4">
        <View className="h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#0E8D4B]">
          <Text className="text-[10px] font-bold text-[#0E8D4B]">{quizOverview.dailyProgress}%</Text>
        </View>
        <Text className="ml-4 text-[14px] text-muted">Daily goal progress</Text>
      </View>
    </FlowScreen>
  );
}
