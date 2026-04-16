import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { speakingIntro } from "@/src/data/app-data";

export default function SpeakingIntroScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" avatarLabel="SP" />}>
      <View className="items-center gap-5">
        <View className="h-24 w-24 items-center justify-center rounded-[30px] bg-brand-100">
          <MaterialCommunityIcons name="microphone-outline" size={44} color="#067647" />
        </View>
        <Text className="text-center text-[44px] font-extrabold leading-[46px] tracking-[-2px] text-ink">
          {speakingIntro.title}
        </Text>
        <Text className="max-w-[320px] text-center text-[18px] leading-7 text-muted">
          {speakingIntro.subtitle}
        </Text>
      </View>

      <SoftCard className="mt-10 rounded-[32px] bg-[#F3F8F5] p-6">
        <Text className="text-sm font-bold tracking-[3px] text-muted">GOAL</Text>
        <Text className="mt-3 text-[24px] font-extrabold text-ink">{speakingIntro.goal}</Text>
        <Text className="mt-3 text-base leading-7 text-muted">No headphones required</Text>
      </SoftCard>

      <View className="mt-8 gap-3">
        <PillButton
          label="Start Speaking"
          onPress={() => router.push("/practice/recording")}
        />
        <PillButton
          label="Try Shadowing"
          variant="secondary"
          onPress={() => router.push("/practice/listening-question")}
        />
      </View>
    </ScreenShell>
  );
}
