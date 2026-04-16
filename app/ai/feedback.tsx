import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { aiFeedback } from "@/src/data/app-data";

export default function AiFeedbackScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="AI" />}>
      <View className="gap-3">
        <Text className="text-sm font-bold tracking-[3px] text-muted">PERFORMANCE REVIEW</Text>
        <Text className="text-[44px] font-extrabold leading-[46px] tracking-[-2px] text-ink">
          {aiFeedback.title}
        </Text>
        <Text className="max-w-[330px] text-[18px] leading-8 text-muted">{aiFeedback.subtitle}</Text>
      </View>

      <View className="mt-8 flex-row gap-4">
        {aiFeedback.scores.map((score) => (
          <SoftCard key={score.id} className="flex-1 items-center rounded-[30px] bg-[#F8FCF9] px-4 py-6">
            <Text className="text-xs font-bold tracking-[2px] text-muted">{score.label.toUpperCase()}</Text>
            <Text className="mt-4 text-[28px] font-extrabold text-brand-700">{score.value}</Text>
          </SoftCard>
        ))}
      </View>

      <SoftCard className="mt-4 rounded-[32px]">
        <View className="flex-row items-center gap-3">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-brand-100">
            <MaterialCommunityIcons name="star-four-points-outline" size={24} color="#067647" />
          </View>
          <Text className="text-[24px] font-extrabold text-ink">What went well</Text>
        </View>

        <View className="mt-5 gap-3">
          {aiFeedback.wins.map((item) => (
            <View key={item} className="flex-row gap-3">
              <MaterialCommunityIcons name="check-circle-outline" size={22} color="#067647" />
              <Text className="flex-1 text-[16px] leading-7 text-ink">{item}</Text>
            </View>
          ))}
        </View>
      </SoftCard>

      <SoftCard className="mt-4 rounded-[32px] bg-brand-700">
        <Text className="text-sm font-bold tracking-[3px] text-white/70">NEXT STEPS</Text>
        <View className="mt-5 gap-4">
          {aiFeedback.nextSteps.map((item, index) => (
            <View key={item} className="flex-row gap-4">
              <View className="h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Text className="font-bold text-white">{index + 1}</Text>
              </View>
              <Text className="flex-1 text-[16px] leading-7 text-white">{item}</Text>
            </View>
          ))}
        </View>
      </SoftCard>

      <View className="mt-8 gap-3">
        <PillButton label="See AI Examples" onPress={() => router.push("/ai/examples")} />
        <PillButton
          label="Try Another Recording"
          variant="secondary"
          onPress={() => router.push("/practice/recording")}
        />
      </View>
    </ScreenShell>
  );
}
