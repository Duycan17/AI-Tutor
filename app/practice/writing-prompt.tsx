import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { writingPrompt } from "@/src/data/app-data";

export default function WritingPromptScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="WR" />}>
      <View className="mt-4 items-center gap-6">
        <View className="h-24 w-24 items-center justify-center rounded-[28px] bg-brand-100">
          <MaterialCommunityIcons name="pencil-box-outline" size={46} color="#067647" />
        </View>
        <Text className="text-[20px] font-semibold text-muted">Writing Prompt</Text>
      </View>

      <SoftCard className="mt-10 rounded-[36px] bg-white/95 p-8">
        <Text className="text-sm font-semibold tracking-[3px] text-muted">{writingPrompt.eyebrow}</Text>
        <Text className="mt-5 text-[44px] font-extrabold leading-[46px] tracking-[-2px] text-ink">
          {writingPrompt.title}
        </Text>
        <Text className="mt-5 text-[18px] leading-8 text-muted">
          Capture a real moment from today. Aim for 4 to 6 sentences and focus on clarity before perfection.
        </Text>
      </SoftCard>

      <View className="mt-8 gap-3">
        <PillButton
          label={writingPrompt.cta}
          onPress={() => router.push("/ai/session")}
        />
        <PillButton
          label="Need Grammar Support"
          variant="secondary"
          onPress={() => router.push("/practice/grammar-modules")}
        />
      </View>
    </ScreenShell>
  );
}
