import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { flashcardDeck } from "@/src/data/app-data";

export default function FlashcardsScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const current = flashcardDeck[index];

  const moveNext = () => {
    setIndex((prev) => (prev + 1) % flashcardDeck.length);
    setRevealed(false);
  };

  return (
    <ScreenShell header={<AppHeader title="Verdant Scholar" mode="close" avatarLabel="VS" />}>
      <View className="items-center gap-3">
        <View className="h-24 w-24 items-center justify-center rounded-full border-[8px] border-brand-700">
          <Text className="text-[18px] font-extrabold text-brand-700">{12 + index}/40</Text>
        </View>
        <Text className="text-sm font-bold tracking-[3px] text-muted">PRACTICE SESSION</Text>
      </View>

      <Pressable onPress={() => setRevealed((prev) => !prev)} className="mt-12">
        <SoftCard className="min-h-[520px] items-center justify-center gap-8 px-8">
          {!revealed ? (
            <>
              <View className="rounded-full bg-[#9CC0AF] px-6 py-4">
                <Text className="text-base font-bold tracking-[2px] text-brand-900">
                  {current.label} • {current.phonetic}
                </Text>
              </View>
              <Text className="text-center text-[64px] font-extrabold leading-[68px] tracking-[-3px] text-ink">
                {current.word}
              </Text>
              <View className="h-28 w-28 items-center justify-center rounded-full bg-[#EEF5F1]">
                <MaterialCommunityIcons name="volume-high" size={44} color="#067647" />
              </View>
              <View className="items-center gap-3">
                <Text className="text-center text-[22px] font-semibold text-[#99A39D]">
                  Tap to see meaning
                </Text>
                <MaterialCommunityIcons name="gesture-tap" size={34} color="#C5CDC8" />
              </View>
            </>
          ) : (
            <>
              <View className="flex-row gap-2">
                <View className="rounded-full bg-brand-100 px-4 py-2">
                  <Text className="font-semibold text-brand-900">ADJECTIVE</Text>
                </View>
                <View className="rounded-full bg-brand-100 px-4 py-2">
                  <Text className="font-semibold text-brand-900">B2 LEVEL</Text>
                </View>
              </View>

              <Text className="text-center text-[54px] font-extrabold leading-[56px] tracking-[-2px] text-ink">
                {current.word}
              </Text>
              <Text className="text-lg italic text-muted">{current.phonetic}</Text>

              <View className="w-full gap-5">
                <View>
                  <Text className="text-sm font-bold tracking-[3px] text-muted">DEFINITION</Text>
                  <Text className="mt-2 text-[28px] font-bold leading-10 text-ink">
                    {current.definition}
                  </Text>
                </View>

                <View>
                  <Text className="text-sm font-bold tracking-[3px] text-muted">EXAMPLE USAGE</Text>
                  <Text className="mt-2 text-lg leading-8 text-ink">"{current.example}"</Text>
                </View>

                <View className="flex-row flex-wrap gap-3">
                  {current.tags.map((tag) => (
                    <View key={tag} className="rounded-full bg-brand-100 px-4 py-3">
                      <Text className="font-semibold text-brand-900">{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </>
          )}
        </SoftCard>
      </Pressable>

      <View className="mt-8 gap-3">
        <PillButton
          label={revealed ? "Next Card" : "Reveal Meaning"}
          onPress={revealed ? moveNext : () => setRevealed(true)}
        />
        <PillButton
          label="Dive Deeper"
          variant="secondary"
          onPress={() => router.push("/modules/word-detail")}
        />
      </View>
    </ScreenShell>
  );
}
