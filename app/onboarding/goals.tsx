import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import type { ComponentProps } from "react";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import {
  HeaderIconButton,
  IconBadge,
  OnboardingBackdrop,
  PrimaryAction,
  ProgressDots,
} from "@/src/components/onboarding";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

const goals = [
  { id: "exam", eyebrow: "FOCUS", title: "Exam prep", icon: "school-outline" as IconName },
  {
    id: "social",
    eyebrow: "SOCIAL",
    title: "Speaking confidence",
    icon: "account-voice" as IconName,
  },
  { id: "travel", eyebrow: "LIFESTYLE", title: "Travel", icon: "compass-outline" as IconName },
  { id: "work", eyebrow: "CAREER", title: "Work comms", icon: "briefcase-outline" as IconName },
];

export default function GoalsSelectionScreen() {
  const router = useRouter();
  const [selectedGoal, setSelectedGoal] = useState("exam");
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
          <HeaderIconButton icon="arrow-left" onPress={() => router.replace("/welcome")} />
          <View className="w-[44%]">
            <ProgressDots total={4} active={1} />
          </View>
          <View className="rounded-full bg-brand-100/70 px-3 py-1">
            <Text className="text-[18px] font-bold text-muted">1/4</Text>
          </View>
        </View>

        <Text className="mt-10 max-w-[320px] text-[40px] leading-[44px] tracking-[-1.2px] text-ink">
          What is your primary goal?
        </Text>
        <Text className="mt-4 max-w-[330px] text-[16px] leading-7 text-muted">
          Tailor your learning journey at the EnglishFlow conservatory.
        </Text>

        <View className="mt-8 flex-row flex-wrap justify-between gap-y-4">
          {goals.map((goal) => {
            const isSelected = goal.id === selectedGoal;

            return (
              <Pressable
                key={goal.id}
                onPress={() => setSelectedGoal(goal.id)}
                className={`h-[162px] w-[48%] rounded-[26px] border px-4 py-5 ${
                  isSelected
                    ? "border-brand-700 bg-white"
                    : "border-brand-900/5 bg-white/80"
                }`}
                style={{
                  shadowColor: "#064E3B",
                  shadowOpacity: isSelected ? 0.12 : 0.05,
                  shadowRadius: isSelected ? 18 : 10,
                  shadowOffset: { width: 0, height: isSelected ? 10 : 5 },
                  elevation: isSelected ? 5 : 2,
                }}
              >
                <IconBadge
                  icon={goal.icon}
                  className={`h-16 w-16 ${isSelected ? "bg-brand-100" : "bg-brand-100/65"}`}
                  iconSize={28}
                  iconColor="#4A5A55"
                />

                {isSelected ? (
                  <View className="absolute right-4 top-4 h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-brand-700">
                    <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" />
                  </View>
                ) : null}

                <View className="mt-auto">
                  <Text
                    className={`text-[13px] font-semibold tracking-[1.6px] ${
                      isSelected ? "text-brand-700" : "text-muted"
                    }`}
                  >
                    {goal.eyebrow}
                  </Text>
                  <Text className="mt-2 text-[21px] font-extrabold leading-7 text-ink">
                    {goal.title}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <Text className="mt-5 text-center text-[13px] text-muted">You can change this anytime later.</Text>

        <View className="mt-6 items-center">
          <View className="h-[126px] w-[126px] items-center justify-center overflow-hidden rounded-[30px] bg-[#102B35]">
            <View className="absolute -left-6 top-3 h-16 w-16 rounded-full bg-[#5DE1E6]/20" />
            <View className="absolute -right-5 bottom-0 h-24 w-24 rounded-full bg-[#1C9CC3]/25" />
            <MaterialCommunityIcons name="bookshelf" size={46} color="#D2F1FF" />
          </View>
        </View>

        <PrimaryAction
          label="Continue"
          className="mt-6"
          onPress={() => router.push("/onboarding/placement-start")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
