import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
  IconBadge,
  OnboardingBackdrop,
  PrimaryAction,
  ProgressRing,
  SurfaceCard,
} from "@/src/components/onboarding";

export default function PlacementResultScreen() {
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
          <Pressable
            onPress={() => router.replace("/welcome")}
            className="h-12 w-12 items-center justify-center"
          >
            <MaterialCommunityIcons name="close" size={34} color="#44534B" />
          </Pressable>
        </View>

        <Text className="mt-8 text-[42px] leading-[46px] tracking-[-1.6px] text-ink">
          Your path is <Text className="italic text-brand-700">clear.</Text>
        </Text>
        <Text className="mt-4 text-[16px] leading-7 text-muted">
          Based on your assessment, here is your personalized learning trajectory.
        </Text>

        <SurfaceCard className="mt-8 px-5 py-5" elevated>
          <View className="flex-row items-start justify-between">
            <View>
              <Text className="text-[13px] font-semibold tracking-[2px] text-muted">
                PLACEMENT
              </Text>
              <Text className="mt-2 text-[60px] font-extrabold leading-[60px] text-brand-700">
                A2
              </Text>
              <Text className="mt-2 text-[18px] text-muted">Waystage English</Text>
            </View>

            <View className="items-center">
              <ProgressRing value={82} size={76} />
              <Text className="mt-3 text-[13px] font-semibold tracking-[1.2px] text-muted">
                CONFIDENCE
              </Text>
            </View>
          </View>

          <View className="mt-6 flex-row gap-3">
            <SurfaceCard className="flex-1 bg-[#F1F6F2] px-4 py-4">
              <IconBadge icon="check-circle-outline" className="h-10 w-10" circular iconSize={20} />
              <Text className="mt-4 text-[17px] font-bold text-ink">Strengths</Text>
              <Text className="mt-2 text-[14px] leading-6 text-muted">• Vocabulary{"\n"}• Reading</Text>
            </SurfaceCard>
            <SurfaceCard className="flex-1 bg-[#F1F6F2] px-4 py-4">
              <IconBadge icon="arrow-top-right" className="h-10 w-10" circular iconSize={20} />
              <Text className="mt-4 text-[17px] font-bold text-ink">Growth</Text>
              <Text className="mt-2 text-[14px] leading-6 text-muted">• Fluency{"\n"}• Grammar</Text>
            </SurfaceCard>
          </View>
        </SurfaceCard>

        <SurfaceCard className="mt-6 flex-row gap-4 bg-brand-100/35 px-5 py-5">
          <IconBadge icon="chart-line" className="h-14 w-14" circular iconSize={24} iconColor="#224638" />
          <View className="flex-1">
            <Text className="text-[19px] font-extrabold text-[#224638]">Expert Insight</Text>
            <Text className="mt-2 text-[15px] leading-7 text-muted">
              You exhibit strong comprehension of daily phrases. We will focus on bridging
              the gap toward B1 conversational agility.
            </Text>
          </View>
        </SurfaceCard>

        <PrimaryAction
          label="Continue with this plan"
          icon="arrow-right-thin"
          className="mt-7"
          onPress={() => router.push("/auth/sign-up")}
        />

        <Text className="mt-6 text-center text-[13px] text-muted">
          You can adjust your level at any time in settings.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
