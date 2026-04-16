import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { aiTranslate } from "@/src/data/app-data";

export default function AiTranslateScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="AI" />}>
      <View className="flex-row items-center gap-4">
        <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-brand-100">
          <MaterialCommunityIcons name="translate" size={38} color="#067647" />
        </View>
        <View className="flex-1 gap-2">
          <Text className="text-sm font-bold tracking-[3px] text-muted">REAL-TIME ASSIST</Text>
          <Text className="text-[36px] font-extrabold leading-[38px] tracking-[-2px] text-ink">
            Translate with tone.
          </Text>
        </View>
      </View>

      <SoftCard className="mt-8 rounded-[34px] bg-[#F8FCF9]">
        <Text className="text-xs font-bold tracking-[3px] text-muted">{aiTranslate.sourceLabel}</Text>
        <Text className="mt-4 text-[24px] font-bold leading-9 text-ink">{aiTranslate.sourceText}</Text>
        <View className="mt-5 self-start rounded-full bg-white px-4 py-2">
          <Text className="font-semibold text-brand-900">{aiTranslate.detectedLanguage}</Text>
        </View>
      </SoftCard>

      <SoftCard className="mt-4 rounded-[34px] border-brand-700/10 bg-white">
        <Text className="text-xs font-bold tracking-[3px] text-brand-900">{aiTranslate.targetLabel}</Text>
        <Text className="mt-4 text-[24px] font-bold leading-9 text-ink">{aiTranslate.targetText}</Text>
        <View className="mt-5 self-start rounded-full bg-brand-100 px-4 py-2">
          <Text className="font-semibold text-brand-900">{aiTranslate.targetLanguage}</Text>
        </View>
      </SoftCard>

      <View className="mt-4 gap-4">
        <SoftCard className="rounded-[30px]">
          <Text className="text-sm font-bold tracking-[3px] text-muted">WHY THIS WORKS</Text>
          <View className="mt-5 gap-3">
            {aiTranslate.notes.map((note) => (
              <View key={note} className="flex-row gap-3">
                <MaterialCommunityIcons name="check-circle" size={22} color="#067647" />
                <Text className="flex-1 text-[16px] leading-7 text-ink">{note}</Text>
              </View>
            ))}
          </View>
        </SoftCard>

        <SoftCard className="rounded-[30px]">
          <Text className="text-sm font-bold tracking-[3px] text-muted">ALTERNATIVE PROMPTS</Text>
          <View className="mt-5 flex-row flex-wrap gap-3">
            {aiTranslate.alternatives.map((alternative) => (
              <View key={alternative} className="rounded-full bg-brand-50 px-4 py-3">
                <Text className="font-semibold text-brand-900">{alternative}</Text>
              </View>
            ))}
          </View>
        </SoftCard>
      </View>

      <View className="mt-8 gap-3">
        <PillButton label="Use In Example" onPress={() => router.push("/ai/examples")} />
        <PillButton
          label="Practice Pronunciation"
          variant="secondary"
          onPress={() => router.push("/practice/recording")}
        />
      </View>
    </ScreenShell>
  );
}
