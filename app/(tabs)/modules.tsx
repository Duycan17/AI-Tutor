import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { GradientFeatureCard, SoftCard, StatCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { homeStats } from "@/src/data/app-data";

export default function ModulesScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" avatarLabel="AT" />}>
      <View className="gap-4">
        <Text className="text-[18px] text-muted">{homeStats.greeting}</Text>
        <Text className="text-[56px] font-extrabold leading-[58px] tracking-[-2px] text-ink">
          {homeStats.headline}
        </Text>
      </View>

      <SoftCard className="mt-10">
        <Text className="text-sm font-bold tracking-[3px] text-muted">DAILY GOAL</Text>
        <View className="mt-10 flex-row items-center justify-between">
          <View className="gap-2">
            <Text className="text-[56px] font-extrabold tracking-[-2px] text-brand-700">
              {homeStats.dailyGoal}%
            </Text>
            <Text className="text-[18px] text-muted">{homeStats.goalCopy}</Text>
          </View>

          <View className="h-40 w-40 items-center justify-center rounded-full border-[14px] border-brand-700">
            <MaterialCommunityIcons name="star-four-points" size={44} color="#067647" />
          </View>
        </View>
      </SoftCard>

      <View className="mt-8">
        <GradientFeatureCard
          eyebrow={homeStats.peakTag}
          title={homeStats.peakTitle}
          description={homeStats.peakDescription}
          buttonLabel="Start Lesson"
          onPress={() => router.push("/modules/topics")}
        />
      </View>

      <View className="mt-8 flex-row gap-4">
        <StatCard
          label="DAY STREAK"
          value={String(homeStats.dayStreak)}
          icon="lightning-bolt-outline"
        />
        <StatCard
          label="WORDS LEARNED"
          value={String(homeStats.wordsLearned)}
          icon="book-open-page-variant-outline"
        />
      </View>
    </ScreenShell>
  );
}
