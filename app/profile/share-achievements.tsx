import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard, StatCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";

export default function ShareAchievementsScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="Verdant Scholar" mode="back" avatarLabel="JT" />}>
      <View className="gap-4">
        <Text className="text-[40px] font-extrabold leading-[42px] tracking-[-2px] text-ink">
          Share Achievements
        </Text>
        <Text className="text-[18px] leading-7 text-muted">
          Celebrate your progress with a clean summary card ready to post.
        </Text>
      </View>

      <SoftCard className="mt-8">
        <Text className="text-sm font-bold tracking-[3px] text-muted">THIS WEEK</Text>
        <Text className="mt-3 text-[28px] font-extrabold leading-10 text-ink">
          42 new words, 5 active days, and a strong speaking streak.
        </Text>
      </SoftCard>

      <View className="mt-4 flex-row gap-4">
        <StatCard label="TOTAL XP" value="12.4k" icon="star-four-points" />
        <StatCard label="STREAK" value="42" trailing="days" icon="fire" />
      </View>

      <PillButton label="Share Now" className="mt-8" onPress={() => router.back()} />
    </ScreenShell>
  );
}
