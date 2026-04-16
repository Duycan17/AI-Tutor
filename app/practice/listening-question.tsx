import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { listeningQuestion } from "@/src/data/app-data";

export default function ListeningQuestionScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="LS" />}>
      <View className="gap-3">
        <Text className="text-[36px] font-extrabold leading-[40px] tracking-[-1px] text-ink">
          {listeningQuestion.title}
        </Text>
        <Text className="text-[18px] leading-7 text-muted">
          {listeningQuestion.subtitle}
        </Text>
      </View>

      <SoftCard className="mt-8 items-center rounded-[32px] bg-[#F3F8F5] p-8">
        <View className="h-24 w-24 items-center justify-center rounded-full bg-brand-700">
          <MaterialCommunityIcons name="play" size={38} color="#FFFFFF" />
        </View>
        <Text className="mt-5 text-center text-base text-muted">
          Tap to replay the clip before choosing your answer.
        </Text>
      </SoftCard>

      <View className="mt-6 gap-4">
        {listeningQuestion.options.map((option) => {
          const isSelected = selected === option.id;
          return (
            <Pressable key={option.id} onPress={() => setSelected(option.id)}>
              <SoftCard
                className={`rounded-[28px] p-5 ${
                  isSelected ? "border-brand-700 bg-brand-50" : ""
                }`}
              >
                <View className="flex-row gap-4">
                  <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
                    <Text className="font-bold text-brand-900">{option.id}</Text>
                  </View>
                  <View className="flex-1 gap-1">
                    <Text className="text-[18px] font-extrabold text-ink">{option.phrase}</Text>
                    <Text className="text-sm text-muted">{option.translation}</Text>
                  </View>
                </View>
              </SoftCard>
            </Pressable>
          );
        })}
      </View>

      <View className="mt-8 gap-3">
        <PillButton
          label="Check Answer"
          onPress={() => router.push("/practice/quiz-ready")}
        />
        <PillButton
          label="Back to Audio Paths"
          variant="secondary"
          onPress={() => router.push("/practice/listening-series")}
        />
      </View>
    </ScreenShell>
  );
}
