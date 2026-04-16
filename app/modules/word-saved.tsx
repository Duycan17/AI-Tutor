import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowScreen } from "@/src/components/flow-chrome";
import { wordSavedState } from "@/src/data/app-data";

export default function WordSavedScreen() {
  const router = useRouter();

  return (
    <FlowScreen contentClassName="items-center justify-center pt-10" activeTab="modules">
      <View className="items-center">
        <View className="h-32 w-32 items-center justify-center rounded-full bg-[#12A33E]">
          <MaterialCommunityIcons name="check" size={56} color="#FFFFFF" />
        </View>
        <Text className="mt-10 text-[18px] font-extrabold text-ink">Word saved</Text>
        <Text className="mt-4 max-w-[260px] text-center text-[16px] leading-7 text-muted">
          &quot;{wordSavedState.word}&quot; has been successfully added to your{" "}
          <Text className="font-bold text-brand-700">{wordSavedState.collection}</Text>.
        </Text>
      </View>

      <View
        className="mt-10 w-full rounded-[28px] bg-white/95 p-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-center gap-4">
          <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-[#DFFAE7]">
            <MaterialCommunityIcons name="wallet-membership" size={22} color="#067647" />
          </View>
          <View>
            <Text className="text-[14px] font-bold text-ink">Personal Bank</Text>
            <Text className="text-[12px] text-muted">
              {wordSavedState.totalWords} total words collected
            </Text>
          </View>
        </View>

        <View className="mt-5 rounded-[20px] bg-[#EEF4F0] p-4">
          <Text className="text-[11px] font-bold tracking-[2px] text-muted">DAILY GOAL</Text>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-[28px] font-extrabold text-ink">
              {wordSavedState.dailyGoal}/{wordSavedState.dailyGoalTarget}
            </Text>
            <View className="h-14 w-14 items-center justify-center rounded-full border-[4px] border-brand-700">
              <MaterialCommunityIcons name="chart-timeline-variant" size={20} color="#067647" />
            </View>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/modules/word-detail")}
        className="mt-10 w-full rounded-[18px] bg-[#0AA33B] py-5"
        style={{
          shadowColor: "#067647",
          shadowOpacity: 0.2,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 10 },
          elevation: 6,
        }}
      >
        <Text className="text-center text-[18px] font-bold text-white">Continue Learning</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/modules/recent-words")} className="mt-6">
        <Text className="text-[16px] font-bold text-[#38443F]">View Word Bank</Text>
      </Pressable>
    </FlowScreen>
  );
}
