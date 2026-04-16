import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";

export default function QuizReadyScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="EF" />}>
      <View className="gap-4">
        <Text className="text-[42px] font-extrabold leading-[44px] tracking-[-2px] text-ink">
          Quiz is ready
        </Text>
        <Text className="text-[18px] leading-7 text-muted">
          You&apos;ll answer 10 questions in a focused 3-minute sprint.
        </Text>
      </View>

      <SoftCard className="mt-8">
        <Text className="text-sm font-bold tracking-[3px] text-muted">BEFORE YOU START</Text>
        <Text className="mt-3 text-[20px] font-bold leading-8 text-ink">
          Find a quiet spot, read each prompt carefully, and trust your first instinct.
        </Text>
      </SoftCard>

      <View className="mt-8 gap-3">
        <PillButton label="Begin Session" onPress={() => router.push("/practice/quiz-result")} />
        <PillButton label="Review Word Detail" variant="secondary" onPress={() => router.push("/modules/word-detail")} />
      </View>
    </ScreenShell>
  );
}
