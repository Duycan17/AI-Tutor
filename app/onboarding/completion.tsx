import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
  IconBadge,
  OnboardingBackdrop,
  PrimaryAction,
  SurfaceCard,
} from "@/src/components/onboarding";

export default function OnboardingCompletionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pt-6"
        contentContainerStyle={{ paddingBottom: insets.bottom + 22 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <BrandMark compact variant="minimal" />
          <View className="mt-6 h-[232px] w-[232px] items-center justify-center rounded-full border-[5px] border-brand-700/95 bg-white/55">
            <View className="absolute h-36 w-36 rounded-full bg-brand-100/55" />
            <View className="h-32 w-32 items-center justify-center rounded-full bg-brand-700 shadow-soft">
              <View className="h-[74px] w-[74px] items-center justify-center rounded-full bg-white">
                <MaterialCommunityIcons name="check-bold" size={38} color="#16A34A" />
              </View>
            </View>
          </View>
        </View>

        <Text className="mt-9 text-center text-[40px] font-extrabold tracking-[-1.2px] text-ink">
          You&apos;re all set
        </Text>
        <Text className="mt-3 px-2 text-center text-[16px] leading-7 text-muted">
          Your personalized learning path is ready. Let&apos;s start your journey toward
          fluency.
        </Text>

        <View className="mt-8 flex-row gap-3">
          <SurfaceCard className="flex-1 rounded-[24px] px-5 py-5" elevated>
            <MaterialCommunityIcons name="signal-cellular-3" size={28} color="#067647" />
            <Text className="mt-5 text-[14px] font-semibold tracking-[1.8px] text-muted">LEVEL</Text>
            <Text className="mt-2 text-[36px] font-extrabold leading-9 text-ink">A2</Text>
            <Text className="mt-1 text-[13px] text-muted">Current estimate</Text>
          </SurfaceCard>
          <SurfaceCard className="flex-1 rounded-[24px] px-5 py-5" elevated>
            <MaterialCommunityIcons name="account-voice" size={28} color="#067647" />
            <Text className="mt-5 text-[14px] font-semibold tracking-[1.8px] text-muted">GOAL</Text>
            <Text className="mt-2 text-[28px] font-extrabold leading-8 text-ink">Speaking</Text>
            <Text className="mt-1 text-[13px] text-muted">Priority skill</Text>
          </SurfaceCard>
        </View>

        <SurfaceCard className="mt-6 flex-row items-center gap-4 bg-white/90 px-5 py-5">
          <IconBadge
            icon="calendar-month-outline"
            className="h-14 w-14 rounded-[18px]"
            iconSize={24}
          />
          <View className="flex-1">
            <Text className="text-[14px] font-semibold tracking-[1.6px] text-muted">YOUR PLAN</Text>
            <Text className="mt-1 text-[22px] font-extrabold text-ink">Daily at 7:30 PM</Text>
          </View>
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#EEF4F0]">
            <MaterialCommunityIcons name="pencil-outline" size={20} color="#9BAEA2" />
          </View>
        </SurfaceCard>

        <PrimaryAction
          label="Go to my dashboard"
          className="mt-7"
          onPress={() => router.replace("/(tabs)/modules")}
        />
        <Pressable onPress={() => router.replace("/(tabs)/modules")} className="mt-5 items-center">
          <Text className="text-[17px] font-semibold text-muted">Maybe later</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
