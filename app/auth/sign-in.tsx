import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthField } from "@/src/components/auth-field";
import { BrandMark } from "@/src/components/brand-mark";
import { OnboardingBackdrop, PrimaryAction, SurfaceCard } from "@/src/components/onboarding";

export default function SignInScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <OnboardingBackdrop />

      <ScrollView
        className="flex-1"
        contentContainerClassName="grow px-6 pb-6 pt-4"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center gap-3">
          <View className="min-w-0 flex-1">
            <BrandMark compact variant="minimal" />
          </View>
          <Pressable
            onPress={() => router.replace("/auth/sign-up")}
            className="h-12 w-12 items-center justify-center"
          >
            <MaterialCommunityIcons name="arrow-left" size={32} color="#44534B" />
          </Pressable>
        </View>

        <View className="mt-8 gap-3">
          <Text className="text-[44px] leading-[46px] tracking-[-1.8px] text-ink">
            Welcome back
          </Text>
          <Text className="max-w-[320px] text-[16px] leading-6 text-muted">
            Continue your curated study path and pick up right where you left off.
          </Text>
        </View>

        <SurfaceCard className="mt-6 rounded-[24px] bg-[#F3F8F5] p-4">
          <Text className="text-sm font-bold tracking-[3px] text-muted">QUICK REMINDER</Text>
          <Text className="mt-2 text-[17px] font-bold leading-7 text-ink">
            Your current plan is focused on speaking confidence and daily vocabulary review.
          </Text>
        </SurfaceCard>

        <View className="mt-6 gap-5">
          <AuthField
            label="EMAIL ADDRESS"
            placeholder="name@example.com"
            icon="email-outline"
            labelClassName="text-[14px] tracking-[2.2px]"
            containerClassName="rounded-[22px] border-0 bg-white"
          />
          <AuthField
            label="PASSWORD"
            placeholder="Enter your password"
            icon="lock-outline"
            trailingIcon="eye-outline"
            secureTextEntry
            labelClassName="text-[14px] tracking-[2.2px]"
            containerClassName="rounded-[22px] border-0 bg-white"
          />
        </View>

        <View className="mt-4 flex-row justify-end">
          <Link href="/auth/forgot-password" asChild>
            <Pressable>
              <Text className="text-base font-semibold text-brand-700">Forgot password?</Text>
            </Pressable>
          </Link>
        </View>

        <PrimaryAction
          label="Sign in"
          className="mt-6"
          onPress={() => router.replace("/(tabs)/modules")}
        />

        <View className="mt-8 items-center gap-3">
          <Pressable onPress={() => router.push("/auth/sign-up")} className="flex-row items-center">
            <Text className="text-[16px] text-muted">New here? </Text>
            <Text className="text-[16px] font-bold text-brand-700">Create account</Text>
          </Pressable>

          <Text className="px-4 text-center text-[12px] leading-5 text-muted">
            Built mobile-first: forms stay scrollable, buttons stay full-width, and action rows never depend on fragile percentage widths.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
