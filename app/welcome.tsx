import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import type { ComponentProps } from "react";

import { BrandMark } from "@/src/components/brand-mark";
import {
  OnboardingBackdrop,
  PrimaryAction,
  SecondaryAction,
  SurfaceCard,
} from "@/src/components/onboarding";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

const highlights = [
  {
    id: "lessons",
    icon: "clock-time-five-outline" as IconName,
    label: "5-minute lessons",
  },
  {
    id: "ai",
    icon: "star-four-points" as IconName,
    label: "Instant AI corrections",
  },
  {
    id: "path",
    icon: "vector-polyline" as IconName,
    label: "Personal study path",
  },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="grow px-6 pt-3"
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="min-w-0">
          <BrandMark compact variant="minimal" />
        </View>

        <View className="mt-5 self-start rounded-[22px] border border-brand-100 bg-brand-100/50 px-3 py-1.5">
          <Text className="text-[9px] font-semibold tracking-[2.4px] text-muted">
            BOUTIQUE LANGUAGE CONSERVATORY
          </Text>
        </View>

        <Text className="mt-4 text-[40px] font-extrabold leading-[42px] tracking-[-1.4px] text-ink">
          Learn practical{"\n"}
          <Text className="italic text-brand-700">English</Text> every day
        </Text>

        <View className="mt-6 gap-3">
          {highlights.map((item) => (
            <SurfaceCard
              key={item.id}
              className="flex-row items-center gap-3 rounded-[24px] bg-[#F3F8F5] p-4"
            >
              <View className="h-12 w-12 items-center justify-center rounded-full bg-white">
                <MaterialCommunityIcons name={item.icon} size={24} color="#067647" />
              </View>
              <Text className="flex-1 text-[16px] font-bold text-muted">{item.label}</Text>
            </SurfaceCard>
          ))}
        </View>

        <View className="mt-5 overflow-hidden rounded-[28px] bg-brand-900 p-5">
          <View className="absolute inset-0 bg-[#072F35]" />
          <View className="absolute left-10 top-10 h-28 w-28 rounded-full bg-[#1C9CC3]/30" />
          <View className="absolute right-[-20px] bottom-[-10px] h-40 w-40 rounded-full bg-[#5DE1E6]/20" />
          <View className="relative min-h-[148px] rotate-[-2deg] items-center justify-center rounded-[24px] border border-white/10 bg-white/5">
            <View className="absolute left-1/2 top-0 h-20 w-20 -translate-x-10 border-x border-t border-[#A9E9FF]/35" />
            <Text className="text-[34px] font-light tracking-[1px] text-[#A9E9FF]/85">
              learning
            </Text>
            <View className="absolute bottom-4 h-8 w-32 rounded-t-[20px] bg-[#A9E9FF]/35" />
          </View>
        </View>

        <View className="mt-5 gap-3 pt-1">
          <PrimaryAction label="Get started" onPress={() => router.push("/onboarding/goals")} />
          <SecondaryAction
            label="Log in"
            onPress={() => router.push("/auth/sign-in")}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
