import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { AuthField } from "@/src/components/auth-field";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";

export default function EditProfileScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="Verdant Scholar" mode="back" avatarLabel="JT" />}>
      <View className="gap-4">
        <Text className="text-[42px] font-extrabold leading-[44px] tracking-[-2px] text-ink">
          Edit Profile
        </Text>
        <Text className="text-[18px] leading-7 text-muted">
          Update the details that shape your learning path.
        </Text>
      </View>

      <View className="mt-8 gap-6">
        <AuthField label="DISPLAY NAME" placeholder="Julian Thorne" icon="account-outline" />
        <AuthField label="FOCUS AREA" placeholder="Advanced Botany & Latin" icon="school-outline" />
      </View>

      <SoftCard className="mt-8">
        <Text className="text-sm font-bold tracking-[3px] text-muted">LEARNING GOAL</Text>
        <Text className="mt-3 text-[20px] font-bold leading-8 text-ink">
          Keep speaking confidence high while growing academic vocabulary depth.
        </Text>
      </SoftCard>

      <PillButton label="Save Changes" className="mt-8" onPress={() => router.back()} />
    </ScreenShell>
  );
}
