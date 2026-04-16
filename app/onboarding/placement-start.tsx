import { useRouter } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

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
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pt-4"
        contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <View className="max-w-[44%]">
            <BrandMark compact variant="minimal" />
          </View>
          <View className="flex-row items-center gap-2">
            <View className="w-[132px]">
              <ProgressDots total={4} active={2} />
            </View>
            <Text className="text-[13px] font-bold tracking-[1px] text-muted">STEP 2/4</Text>
          </View>
        </View>

        <SurfaceCard className="mt-6 overflow-hidden px-5 py-5" elevated>
          <View className="absolute -right-8 top-10 h-40 w-40 rounded-full bg-brand-100/45" />
          <View className="absolute -left-10 bottom-[-30px] h-44 w-44 rounded-full bg-brand-100/40" />

          <View className="min-h-[234px] items-center justify-center rounded-[20px] bg-white">
            <View className="h-40 w-40 items-center justify-center rounded-[28px] bg-[#162A35]">
              <View className="h-20 w-20 items-center justify-center rounded-full bg-[#BEE9F8]/15">
                <MaterialCommunityIcons name="check-bold" size={42} color="#D8F2FF" />
              </View>
            </View>
          </View>

          <View className="absolute bottom-5 right-5 rounded-full border border-brand-100 bg-[#D1EBDD] px-4 py-2">
            <Text className="text-[14px] font-semibold tracking-[0.6px] text-[#355449]">Placement</Text>
          </View>
        </SurfaceCard>

        <Text className="mt-8 text-center text-[38px] font-extrabold tracking-[-1.2px] text-ink">
          Quick level check
        </Text>
        <Text className="mt-3 text-center text-[16px] leading-7 text-muted">
          Answer 8 short questions. Your level can be changed anytime.
        </Text>

        <View className="mt-7 flex-row justify-between gap-3">
          <SurfaceCard className="flex-1 rounded-[22px] bg-white/90 px-5 py-5">
            <IconBadge icon="timer-outline" className="h-12 w-12 bg-brand-100" iconSize={24} circular />
            <Text className="mt-5 text-[13px] font-semibold tracking-[2.2px] text-muted/80">DURATION</Text>
            <Text className="mt-1 text-[28px] font-extrabold tracking-[-0.4px] text-ink">3 min</Text>
            <Text className="mt-1 text-[13px] text-muted">Fast confidence check</Text>
          </SurfaceCard>
          <SurfaceCard className="flex-1 rounded-[22px] bg-white/90 px-5 py-5">
            <IconBadge
              icon="text-box-check-outline"
              className="h-12 w-12 bg-brand-100"
              iconSize={24}
              circular
            />
            <Text className="mt-5 text-[13px] font-semibold tracking-[2.2px] text-muted/80">QUESTIONS</Text>
            <Text className="mt-1 text-[28px] font-extrabold tracking-[-0.4px] text-ink">8 items</Text>
            <Text className="mt-1 text-[13px] text-muted">Adaptive and practical</Text>
          </SurfaceCard>
        </View>

        <View className="mt-4 rounded-[16px] border border-brand-100 bg-brand-100/35 px-4 py-3">
          <Text className="text-center text-[13px] text-muted">
            Your result helps personalize lessons from day one.
            </Text>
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
