import { useRouter } from "expo-router";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
  IconBadge,
  OnboardingBackdrop,
  PrimaryAction,
  ProgressDots,
  SurfaceCard,
} from "@/src/components/onboarding";

export default function WelcomeStepScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <View className="flex-1 px-6 pb-5 pt-4">
        <BrandMark compact variant="minimal" />

        <View className="flex-1 justify-center">
          <SurfaceCard className="px-7 py-8" elevated>
            <IconBadge
              icon="star-four-points"
              className="h-20 w-20"
              circular={false}
              iconSize={32}
            />

            <Text className="mt-8 text-[46px] leading-[50px] tracking-[-1.8px] text-ink">
              Welcome to{"\n"}
              <Text className="text-brand-700">EnglishFlow AI</Text>
            </Text>

            <Text className="mt-5 max-w-[280px] text-[17px] leading-7 text-muted">
              Master practical English with personalized AI coaching and daily immersive
              practice.
            </Text>

            <View className="mt-10">
              <ProgressDots total={3} active={1} />
            </View>
          </SurfaceCard>
        </View>

        <PrimaryAction label="Continue" onPress={() => router.replace("/welcome")} />
      </View>
    </SafeAreaView>
  );
}
