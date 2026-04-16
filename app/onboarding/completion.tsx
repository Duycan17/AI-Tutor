import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
  IconBadge,
  OnboardingBackdrop,
  PrimaryAction,
  SurfaceCard,
} from "@/src/components/onboarding";

export default function OnboardingCompletionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-6 pt-6"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <BrandMark compact variant="minimal" />
          <View className="mt-6 h-52 w-52 items-center justify-center rounded-full border-[4px] border-brand-700/95 bg-white/45">
            <View className="h-32 w-32 items-center justify-center rounded-full bg-brand-700">
              <View className="h-16 w-16 items-center justify-center rounded-full bg-white">
                <MaterialCommunityIcons name="check" size={34} color="#16A34A" />
              </View>
            </View>
          </View>
        </View>

        <Text className="mt-10 text-center text-[40px] font-extrabold tracking-[-1.5px] text-ink">
          You&apos;re all set
        </Text>
        <Text className="mt-4 text-center text-[16px] leading-7 text-muted">
          Your personalized learning path is ready. Let&apos;s start your journey toward
          fluency.
        </Text>

        <View className="mt-8 flex-row gap-3">
          <SurfaceCard className="flex-1 px-5 py-5" elevated>
            <MaterialCommunityIcons name="signal-cellular-3" size={28} color="#067647" />
            <Text className="mt-6 text-[14px] font-semibold tracking-[1.6px] text-muted">LEVEL</Text>
            <Text className="mt-2 text-[32px] font-extrabold text-ink">A2</Text>
          </SurfaceCard>
          <SurfaceCard className="flex-1 px-5 py-5" elevated>
            <MaterialCommunityIcons name="account-voice" size={28} color="#067647" />
            <Text className="mt-6 text-[14px] font-semibold tracking-[1.6px] text-muted">GOAL</Text>
            <Text className="mt-2 text-[28px] font-extrabold leading-8 text-ink">Speaking</Text>
          </SurfaceCard>
        </View>

        <SurfaceCard className="mt-6 flex-row items-center gap-4 bg-[#F1F6F2] px-5 py-5">
          <IconBadge
            icon="calendar-month-outline"
            className="h-14 w-14 rounded-[18px]"
            iconSize={24}
          />
          <View className="flex-1">
            <Text className="text-[14px] font-semibold tracking-[1.6px] text-muted">YOUR PLAN</Text>
            <Text className="mt-1 text-[22px] font-extrabold text-ink">Daily at 7:30 PM</Text>
          </View>
          <MaterialCommunityIcons name="pencil-outline" size={22} color="#B6C4BA" />
        </SurfaceCard>

        <PrimaryAction
          label="Go to my dashboard"
          className="mt-7"
          onPress={() => router.replace("/(tabs)/modules")}
        />
        <Pressable onPress={() => router.replace("/(tabs)/modules")} className="mt-7 items-center">
          <Text className="text-[17px] font-semibold text-muted">Maybe later</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
