import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { aiSession } from "@/src/data/app-data";

export default function AiSessionScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="AI" />}>
      <View className="gap-4">
        <Text className="text-sm font-bold tracking-[3px] text-muted">{aiSession.eyebrow}</Text>
        <Text className="max-w-[320px] text-[46px] font-extrabold leading-[48px] tracking-[-2px] text-ink">
          {aiSession.title}
        </Text>
        <Text className="max-w-[330px] text-[18px] leading-8 text-muted">{aiSession.subtitle}</Text>
      </View>

      <SoftCard className="mt-8 overflow-hidden rounded-[36px] bg-brand-700 p-0">
        <View className="gap-6 px-7 py-7">
          <View className="flex-row items-center justify-between">
            <View className="rounded-full bg-white/15 px-4 py-2">
              <Text className="text-xs font-bold tracking-[2px] text-white">{aiSession.streak}</Text>
            </View>
            <MaterialCommunityIcons name="brain" size={28} color="#FFFFFF" />
          </View>

          <View className="flex-row gap-3">
            <View className="flex-1 rounded-[24px] bg-white/10 px-4 py-4">
              <Text className="text-xs font-bold tracking-[2px] text-white/70">FOCUS</Text>
              <Text className="mt-3 text-[18px] font-bold leading-7 text-white">{aiSession.duration}</Text>
            </View>
            <View className="flex-1 rounded-[24px] bg-white/10 px-4 py-4">
              <Text className="text-xs font-bold tracking-[2px] text-white/70">LEVEL</Text>
              <Text className="mt-3 text-[18px] font-bold leading-7 text-white">{aiSession.level}</Text>
            </View>
          </View>
        </View>
      </SoftCard>

      <View className="mt-4 gap-4">
        {aiSession.highlights.map((item) => (
          <SoftCard key={item.id} className="rounded-[30px] bg-[#F8FCF9]">
            <Text className="text-xs font-bold tracking-[3px] text-muted">{item.label}</Text>
            <Text className="mt-3 text-[24px] font-extrabold leading-9 text-ink">{item.value}</Text>
          </SoftCard>
        ))}
      </View>

      <SoftCard className="mt-4 rounded-[32px]">
        <Text className="text-sm font-bold tracking-[3px] text-muted">SMART PROMPTS</Text>
        <View className="mt-5 gap-3">
          {aiSession.prompts.map((prompt) => (
            <View key={prompt} className="rounded-[22px] bg-brand-50 px-5 py-4">
              <Text className="text-[16px] leading-7 text-brand-900">{prompt}</Text>
            </View>
          ))}
        </View>
      </SoftCard>

      <View className="mt-8 gap-3">
        <PillButton label="Open Example Lab" onPress={() => router.push("/ai/examples")} />
        <PillButton
          label="Practice Speaking"
          variant="secondary"
          onPress={() => router.push("/practice/speaking-intro")}
        />
      </View>
    </ScreenShell>
  );
}
