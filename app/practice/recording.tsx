import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { speakingRecording } from "@/src/data/app-data";

export default function RecordingScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="SP" />}>
      <View className="gap-3">
        <Text className="text-sm font-semibold tracking-[3px] text-muted">
          {speakingRecording.eyebrow}
        </Text>
        <Text className="text-[42px] font-extrabold leading-[44px] tracking-[-2px] text-ink">
          {speakingRecording.phrase}
        </Text>
        <Text className="text-base font-semibold text-muted">{speakingRecording.phonetic}</Text>
      </View>

      <SoftCard className="mt-10 items-center rounded-[36px] bg-[#F3F8F5] p-8">
        <View className="h-44 w-44 items-center justify-center rounded-full bg-brand-700">
          <View className="h-28 w-28 items-center justify-center rounded-full border-[10px] border-white/20 bg-brand-500">
            <MaterialCommunityIcons name="microphone" size={42} color="#FFFFFF" />
          </View>
        </View>
        <Text className="mt-8 text-[32px] font-extrabold text-brand-900">
          {speakingRecording.timer}
        </Text>
        <Text className="mt-2 text-[18px] font-bold text-ink">Tap to Stop</Text>
        <Text className="mt-2 text-base text-muted">{speakingRecording.status}</Text>
      </SoftCard>

      <View className="mt-8 gap-3">
        <PillButton label="Review Feedback" onPress={() => router.push("/ai/feedback")} />
        <PillButton label="Back to Speaking" variant="secondary" onPress={() => router.push("/practice/speaking-intro")} />
      </View>
    </ScreenShell>
  );
}
