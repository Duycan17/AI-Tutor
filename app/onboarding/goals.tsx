import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import type { ComponentProps } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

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

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-6 pt-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <HeaderIconButton icon="arrow-left" onPress={() => router.replace("/welcome")} />
          <ProgressDots total={4} active={1} />
          <Text className="text-[18px] font-bold text-muted">1/4</Text>
        </View>

        <Text className="mt-10 text-[42px] leading-[46px] tracking-[-1.6px] text-ink">
          What is your primary goal?
        </Text>
        <Text className="mt-4 text-[16px] leading-7 text-muted">
          Tailor your learning journey at the EnglishFlow conservatory.
        </Text>

        <View className="mt-8 flex-row flex-wrap justify-between gap-y-4">
          {goals.map((goal) => {
            const isSelected = goal.id === selectedGoal;

            return (
              <Pressable
                key={goal.id}
                onPress={() => setSelectedGoal(goal.id)}
                className={`h-[148px] w-[48%] rounded-[26px] px-4 py-5 ${
                  isSelected ? "border-[3px] border-brand-700 bg-white" : "bg-[#F1F6F2]"
                }`}
              >
                <IconBadge
                  icon={goal.icon}
                  className="h-16 w-16"
                  iconSize={28}
                  iconColor="#4A5A55"
                />

                {isSelected ? (
                  <View className="absolute right-4 top-4 h-9 w-9 items-center justify-center rounded-full bg-brand-700">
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
                  <Text className="mt-2 text-[22px] font-extrabold leading-7 text-ink">
                    {goal.title}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        <View className="mt-8 items-center">
          <View className="h-32 w-32 items-center justify-center rounded-[26px] bg-[#11252D]">
            <Text className="text-[40px]">📚</Text>
          </View>
        </View>

        <PrimaryAction
          label="Continue"
          className="mt-5"
          onPress={() => router.push("/onboarding/placement-start")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
