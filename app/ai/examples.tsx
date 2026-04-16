import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { aiExamples } from "@/src/data/app-data";

export default function AiExamplesScreen() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = aiExamples[currentIndex];

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="AI" />}>
      <View className="gap-3">
        <Text className="text-sm font-bold tracking-[3px] text-muted">{current.focus}</Text>
        <Text className="text-[54px] font-extrabold leading-[54px] tracking-[-2px] text-ink">
          {current.word}
        </Text>
        <Text className="text-lg font-bold text-muted">{current.phonetic}</Text>
      </View>

      <View className="mt-8 flex-row gap-4">
        <SoftCard className="flex-1">
          <Text className="text-sm font-bold tracking-[3px] text-muted">ETYMOLOGY</Text>
          <Text className="mt-3 text-lg leading-8 text-ink">{current.etymology}</Text>
        </SoftCard>
        <SoftCard className="w-[120px] items-center justify-center">
          <Text className="text-sm font-bold tracking-[3px] text-muted">DIFFICULTY</Text>
          <Text className="mt-4 text-[38px] font-extrabold text-brand-700">{current.difficulty}</Text>
        </SoftCard>
      </View>

      <SoftCard className="mt-4">
        <Text className="text-sm font-bold tracking-[3px] text-muted">AI GENERATED</Text>
        <Text className="mt-5 text-[30px] font-bold leading-[40px] text-ink">"{current.example}"</Text>
        <Text className="mt-5 text-lg leading-8 text-muted">{current.translation}</Text>
      </SoftCard>

      <View className="mt-4 flex-row gap-3">
        <Pressable
          onPress={() => router.push("/modules/word-detail")}
          className="flex-1 rounded-[24px] bg-brand-100 px-5 py-4"
        >
          <Text className="text-center text-sm font-bold text-brand-900">Explain Context</Text>
        </Pressable>
        <Pressable
          className="flex-1 rounded-[24px] bg-brand-100 px-5 py-4"
          onPress={() => setCurrentIndex((prev) => (prev + 1) % aiExamples.length)}
        >
          <Text className="text-center text-sm font-bold text-brand-900">New Example</Text>
        </Pressable>
      </View>

      <SoftCard className="mt-4">
        <Text className="text-[22px] font-extrabold text-ink">Usage Nuance</Text>
        <Text className="mt-4 text-lg leading-8 text-muted">{current.nuance}</Text>
        <Text className="mt-5 text-xs font-bold italic tracking-[2px] text-brand-900">
          12 others are studying this word
        </Text>
      </SoftCard>

      <View className="mt-8 gap-3">
        <PillButton label="Take Quiz" onPress={() => router.push("/practice/quiz")} />
        <PillButton
          label="See Word Detail"
          variant="secondary"
          onPress={() => router.push("/modules/word-detail")}
        />
      </View>
    </ScreenShell>
  );
}
