import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
  ChoicePill,
  IconBadge,
  OnboardingBackdrop,
  PrimaryAction,
  ToggleSwitch,
  SurfaceCard,
} from "@/src/components/onboarding";

export default function StudyScheduleScreen() {
  const router = useRouter();
  const [frequency, setFrequency] = useState("three");
  const [bestTime, setBestTime] = useState("afternoon");
  const [remindersEnabled, setRemindersEnabled] = useState(true);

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
            onPress={() => router.replace("/auth/sign-up")}
            className="h-12 w-12 items-center justify-center"
          >
            <MaterialCommunityIcons name="close" size={34} color="#44534B" />
          </Pressable>
        </View>

        <Text className="mt-8 text-[42px] leading-[46px] tracking-[-1.6px] text-ink">
          Learning Momentum.
        </Text>
        <Text className="mt-4 text-[16px] leading-7 text-muted">
          Design a ritual that fits your life. Consistency is the secret of the masters.
        </Text>

        <SurfaceCard className="mt-8 bg-[#F1F6F2] px-5 py-5">
          <View className="flex-row items-center gap-4">
            <MaterialCommunityIcons name="calendar-clock-outline" size={28} color="#067647" />
            <Text className="text-[15px] font-bold tracking-[2px] text-muted">FREQUENCY</Text>
          </View>

          <View className="mt-5 flex-row flex-wrap gap-3">
            <ChoicePill label="Daily" active={frequency === "daily"} onPress={() => setFrequency("daily")} />
            <ChoicePill
              label="3 days/week"
              active={frequency === "three"}
              onPress={() => setFrequency("three")}
            />
            <ChoicePill
              label="Weekends"
              active={frequency === "weekends"}
              onPress={() => setFrequency("weekends")}
            />
          </View>
        </SurfaceCard>

        <SurfaceCard className="mt-6 bg-[#F1F6F2] px-5 py-5">
          <View className="flex-row items-center gap-4">
            <MaterialCommunityIcons name="clock-outline" size={28} color="#067647" />
            <Text className="text-[15px] font-bold tracking-[2px] text-muted">BEST TIME</Text>
          </View>

          <View className="mt-5 flex-row justify-between gap-3">
            {[
              { id: "morning", label: "Morning", icon: "white-balance-sunny" as const },
              { id: "afternoon", label: "Afternoon", icon: "weather-sunny" as const },
              { id: "evening", label: "Evening", icon: "weather-night" as const },
            ].map((item) => {
              const active = bestTime === item.id;

              return (
                <Pressable
                  key={item.id}
                  onPress={() => setBestTime(item.id)}
                  className={`flex-1 rounded-[22px] px-3 py-4 ${active ? "bg-brand-700" : "bg-white"}`}
                >
                  <View className="items-center">
                    <MaterialCommunityIcons
                      name={item.icon}
                      size={32}
                      color={active ? "#FFFFFF" : "#567063"}
                    />
                    <Text className={`mt-3 text-[14px] font-bold ${active ? "text-white" : "text-ink"}`}>
                      {item.label}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </SurfaceCard>

        <SurfaceCard className="mt-6 flex-row items-center gap-4 bg-[#F1F6F2] px-5 py-5">
          <IconBadge icon="bell-ring-outline" className="h-16 w-16" iconSize={28} iconColor="#28473D" />
          <View className="flex-1">
            <Text className="text-[18px] font-extrabold text-ink">Study Reminders</Text>
            <Text className="mt-1 text-[14px] leading-6 text-muted">Nudge me when it&apos;s time</Text>
          </View>
          <ToggleSwitch enabled={remindersEnabled} onPress={() => setRemindersEnabled((value) => !value)} />
        </SurfaceCard>

        <PrimaryAction
          label="Save schedule"
          icon="arrow-right-thin"
          className="mt-7"
          onPress={() => router.push("/onboarding/notifications")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
