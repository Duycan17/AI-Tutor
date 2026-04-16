import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard, StatCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { profile } from "@/src/data/app-data";

export default function ProfileScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="Verdant Scholar" avatarLabel="JT" />}>
      <View className="items-center">
        <View className="h-40 w-40 items-center justify-center rounded-full border-[6px] border-brand-700 bg-brand-900">
          <Text className="text-[40px] font-extrabold text-white">JT</Text>
        </View>
        <Text className="mt-8 text-[52px] font-extrabold tracking-[-2px] text-ink">
          {profile.name}
        </Text>
        <Text className="mt-2 text-[22px] text-muted">{profile.specialty}</Text>
      </View>

      <View className="mt-10 flex-row gap-4">
        <StatCard label="TOTAL XP" value={profile.xp} icon="star-four-points" />
        <StatCard label="STREAK" value={String(profile.streak)} trailing="days" icon="fire" />
      </View>

      <PillButton
        label="Edit Profile"
        className="mt-10"
        onPress={() => router.push("/profile/edit")}
      />

      <Pressable onPress={() => router.push("/profile/share-achievements")}>
        <SoftCard className="mt-5 flex-row items-center justify-center gap-4 rounded-full py-5">
          <MaterialCommunityIcons name="share-variant-outline" size={24} color="#4A5A55" />
          <Text className="text-[20px] font-semibold text-muted">Share Achievements</Text>
        </SoftCard>
      </Pressable>
    </ScreenShell>
  );
}
