import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { quizOverview } from "@/src/data/app-data";

export default function QuizEntryScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="EF" />}>
      <View className="gap-3">
        <Text className="text-sm font-bold tracking-[3px] text-muted">{quizOverview.module}</Text>
        <Text className="text-[54px] font-extrabold leading-[54px] tracking-[-2px] text-ink">
          {quizOverview.title}
        </Text>
      </View>

      <View className="mt-8 gap-4">
        {quizOverview.items.map((item) => (
          <SoftCard key={item.label} className="flex-row items-center gap-4">
            <View className="h-16 w-16 items-center justify-center rounded-[20px] bg-brand-100">
              <MaterialCommunityIcons name={item.icon} size={30} color="#067647" />
            </View>
            <View>
              <Text className="text-[20px] font-extrabold text-ink">{item.label}</Text>
              <Text className="text-lg text-muted">{item.caption}</Text>
            </View>
          </SoftCard>
        ))}
      </View>

      <SoftCard className="mt-4">
        <Text className="text-[22px] font-extrabold text-ink">Quiz Description</Text>
        <Text className="mt-4 text-lg leading-8 text-muted">{quizOverview.description}</Text>

        <View className="mt-6 gap-3">
          {quizOverview.rewards.map((reward) => (
            <View key={reward} className="flex-row items-center gap-3">
              <MaterialCommunityIcons name="check-circle-outline" size={20} color="#067647" />
              <Text className="text-base font-medium text-ink">{reward}</Text>
            </View>
          ))}
        </View>
      </SoftCard>

      <PillButton
        label="Start Quiz"
        className="mt-8"
        onPress={() => router.push("/practice/quiz-ready")}
      />
      <Text className="mt-4 text-center text-sm font-medium text-muted">{quizOverview.footnote}</Text>
    </ScreenShell>
  );
}
