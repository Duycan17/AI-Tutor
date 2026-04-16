import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { OnboardingBackdrop } from "@/src/components/onboarding";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/welcome-step");
    }, 1400);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop muted />
      <View className="absolute inset-0">
        <View className="absolute left-0 top-32 h-80 w-44 border-r border-white/40 bg-white/20" />
        <View className="absolute right-0 top-20 h-[520px] w-48 border-l border-white/40 bg-white/25" />
        <View className="absolute bottom-12 left-0 right-0 h-72 bg-[#E9EFEA]/82" />
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <View className="items-center">
          <View
            className="h-32 w-32 items-center justify-center rounded-[36px] bg-brand-700"
            style={{
              shadowColor: "#067647",
              shadowOpacity: 0.18,
              shadowRadius: 24,
              shadowOffset: { width: 0, height: 14 },
              elevation: 8,
            }}
          >
            <MaterialCommunityIcons
              name="book-open-page-variant"
              size={58}
              color="#FFFFFF"
            />
          </View>
          <View className="absolute right-[-8px] top-[88px] h-16 w-16 items-center justify-center rounded-full border-[6px] border-white bg-brand-100/80">
            <Text className="text-[26px] text-brand-900">✦</Text>
          </View>

          <Text className="mt-24 text-center text-[40px] font-extrabold tracking-[-1.4px] text-ink">
            EnglishFlow AI
          </Text>
          <Text className="mt-6 text-center text-[18px] leading-8 text-muted">
            Preparing your learning plan...
          </Text>
        </View>

        <View className="mt-28 h-20 w-20 items-center justify-center rounded-full border-[8px] border-brand-700 bg-white/60">
          <ActivityIndicator size="large" color="#067647" />
        </View>
      </View>

      <View className="bg-[#E9EEEB]/88 px-8 pb-10 pt-14">
        <Text className="text-center text-xs font-medium tracking-[4.5px] text-muted">
          THE BOUTIQUE CONSERVATORY
        </Text>
      </View>
    </SafeAreaView>
  );
}
