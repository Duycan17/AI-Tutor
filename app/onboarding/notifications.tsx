import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { IconBadge, OnboardingBackdrop, PrimaryAction, SurfaceCard } from "@/src/components/onboarding";

export default function NotificationsPermissionScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <View className="flex-1 px-6 pb-6 pt-8">
        <View className="items-center">
          <SurfaceCard className="h-36 w-36 items-center justify-center rounded-full">
            <IconBadge icon="bell-outline" className="h-20 w-20 rounded-full bg-transparent" circular iconSize={40} />
          </SurfaceCard>
        </View>

        <Text className="mt-12 text-center text-[42px] font-extrabold tracking-[-1.6px] text-ink">
          Stay consistent.
        </Text>
        <Text className="mt-4 text-center text-[17px] leading-8 text-muted">
          We only send lesson reminders and progress nudges.
        </Text>

        <SurfaceCard className="mt-10 flex-row gap-4 px-5 py-5" elevated>
          <IconBadge icon="book-open-page-variant-outline" className="h-16 w-16" iconSize={30} />
          <View className="flex-1">
            <Text className="text-[19px] font-extrabold text-ink">Daily Lesson Ready</Text>
            <Text className="mt-2 text-[15px] leading-7 text-muted">
              Your 5-minute streak is waiting. Ready to flow?
            </Text>
          </View>
        </SurfaceCard>

        <View className="mt-auto">
          <PrimaryAction
            label="Allow notifications"
            onPress={() => router.replace("/onboarding/completion")}
          />
          <Pressable onPress={() => router.replace("/onboarding/completion")} className="mt-8 items-center">
            <Text className="text-[17px] font-semibold text-muted">Not now</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
