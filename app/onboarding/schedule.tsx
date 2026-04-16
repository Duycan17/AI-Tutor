import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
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
  const insets = useSafeAreaInsets();

  const frequencyOptions = [
    { id: "daily", label: "Daily" },
    { id: "three", label: "3 days/week" },
    { id: "weekends", label: "Weekends" },
  ] as const;

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pt-4"
        contentContainerStyle={{ paddingBottom: insets.bottom + 22 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <View className="max-w-[76%]">
            <BrandMark compact variant="minimal" />
          </View>
          <Pressable
            onPress={() => router.replace("/auth/sign-up")}
            className="h-12 w-12 items-center justify-center rounded-full bg-white/80"
          >
            <MaterialCommunityIcons name="close" size={34} color="#44534B" />
          </Pressable>
        </View>

        <Text className="mt-8 text-[40px] leading-[44px] tracking-[-1.2px] text-ink">
          Learning Momentum.
        </Text>
        <Text className="mt-3 max-w-[340px] text-[16px] leading-7 text-muted">
          Design a ritual that fits your life. Consistency is the secret of the masters.
        </Text>

        <SurfaceCard className="mt-7 bg-white/90 px-5 py-5">
          <View className="flex-row items-center gap-4">
            <MaterialCommunityIcons name="calendar-clock-outline" size={28} color="#067647" />
            <Text className="text-[15px] font-bold tracking-[2px] text-muted">FREQUENCY</Text>
          </View>

          <View className="mt-5 gap-3">
            <View className="flex-row gap-3">
              {frequencyOptions.slice(0, 2).map((item) => {
                const active = frequency === item.id;

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setFrequency(item.id)}
                    className={`min-h-[52px] flex-1 items-center justify-center rounded-[18px] border px-4 ${
                      active ? "border-brand-700 bg-brand-700" : "border-brand-900/8 bg-[#F5F8F6]"
                    }`}
                  >
                    <Text className={`text-[15px] font-bold ${active ? "text-white" : "text-ink"}`}>
                      {item.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={() => setFrequency("weekends")}
              className={`min-h-[52px] items-center justify-center rounded-[18px] border px-4 ${
                frequency === "weekends"
                  ? "border-brand-700 bg-brand-700"
                  : "border-brand-900/8 bg-[#F5F8F6]"
              }`}
            >
              <Text className={`text-[15px] font-bold ${frequency === "weekends" ? "text-white" : "text-ink"}`}>
                Weekends
              </Text>
            </Pressable>
          </View>
        </SurfaceCard>

        <SurfaceCard className="mt-6 bg-white/90 px-5 py-5">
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
                  className={`flex-1 rounded-[20px] border px-3 py-4 ${
                    active
                      ? "border-brand-700 bg-brand-700"
                      : "border-brand-900/8 bg-[#F5F8F6]"
                  }`}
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

        <SurfaceCard className="mt-6 flex-row items-center gap-4 bg-white/90 px-5 py-5">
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
