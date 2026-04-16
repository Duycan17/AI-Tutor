import { useRouter } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
  IconBadge,
  OnboardingBackdrop,
  PrimaryAction,
  ProgressDots,
  SecondaryAction,
  SurfaceCard,
} from "@/src/components/onboarding";

export default function PlacementStartScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-6 pt-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <BrandMark compact variant="minimal" />
          <View className="flex-row items-center gap-3">
            <ProgressDots total={4} active={2} />
            <Text className="text-[14px] font-bold tracking-[1.2px] text-muted">STEP 2 OF 4</Text>
          </View>
        </View>

        <SurfaceCard className="mt-6 px-5 py-5" elevated>
          <View className="min-h-[240px] items-center justify-center rounded-[20px] bg-white">
            <View className="h-40 w-40 items-center justify-center rounded-[24px] bg-[#182730]">
              <Text className="text-[56px]">✔︎</Text>
            </View>
          </View>
          <View className="absolute bottom-5 right-5 rounded-full bg-[#8DB4A1] px-4 py-2">
            <Text className="text-[15px] text-[#31453A]">/ɪŋ.glɪʃ/</Text>
          </View>
        </SurfaceCard>

        <Text className="mt-8 text-center text-[40px] font-extrabold tracking-[-1.5px] text-ink">
          Quick level check
        </Text>
        <Text className="mt-3 text-center text-[16px] leading-7 text-muted">
          Answer 8 short questions. Your level can be changed anytime.
        </Text>

        <View className="mt-7 flex-row justify-between gap-3">
          <SurfaceCard className="flex-1 rounded-[22px] bg-[#F1F6F2] px-5 py-5">
            <IconBadge icon="timer-outline" className="h-12 w-12" iconSize={24} circular />
            <Text className="mt-6 text-[14px] font-semibold tracking-[2px] text-muted">
              3 MINUTES
            </Text>
          </SurfaceCard>
          <SurfaceCard className="flex-1 rounded-[22px] bg-[#F1F6F2] px-5 py-5">
            <IconBadge icon="text-box-check-outline" className="h-12 w-12" iconSize={24} circular />
            <Text className="mt-6 text-[14px] font-semibold tracking-[2px] text-muted">
              8 ITEMS
            </Text>
          </SurfaceCard>
        </View>

        <PrimaryAction
          label="Start test"
          className="mt-5"
          onPress={() => router.push("/onboarding/placement-question")}
        />
        <SecondaryAction
          label="I already know my level"
          className="mt-5"
          onPress={() => router.push("/onboarding/result")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
