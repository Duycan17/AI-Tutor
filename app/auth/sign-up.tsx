import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthField } from "@/src/components/auth-field";
import { BrandMark } from "@/src/components/brand-mark";
import { OnboardingBackdrop, PrimaryAction } from "@/src/components/onboarding";

export default function SignUpScreen() {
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
            onPress={() => router.replace("/welcome")}
            className="h-12 w-12 items-center justify-center"
          >
            <MaterialCommunityIcons name="close" size={34} color="#44534B" />
          </Pressable>
        </View>

        <View className="mt-8 gap-3">
          <Text className="text-[46px] leading-[48px] tracking-[-1.8px] text-ink">
            Create account
          </Text>
          <Text className="max-w-[320px] text-[16px] leading-6 text-muted">
            Join the boutique language conservatory and start your journey.
          </Text>
        </View>

        <View className="mt-8 gap-5">
          <AuthField
            label="EMAIL ADDRESS"
            placeholder="name@example.com"
            icon="email-outline"
            labelClassName="text-[14px] tracking-[2.2px]"
            containerClassName="rounded-[22px] border-0 bg-white"
            inputClassName="text-[16px]"
          />
          <AuthField
            label="PASSWORD"
            placeholder="Min. 8 characters"
            icon="lock-outline"
            trailingIcon="eye-outline"
            secureTextEntry
            labelClassName="text-[14px] tracking-[2.2px]"
            containerClassName="rounded-[22px] border-0 bg-white"
          />
        </View>

        <PrimaryAction
          label="Create account"
          className="mt-7"
          onPress={() => router.replace("/onboarding/schedule")}
        />

        <View className="mt-7 flex-row items-center gap-3">
          <View className="h-px flex-1 bg-brand-900/10" />
          <Text className="text-sm font-medium tracking-[3px] text-muted">OR CONTINUE WITH</Text>
          <View className="h-px flex-1 bg-brand-900/10" />
        </View>

        <View className="mt-6 flex-row gap-3">
          <Pressable
            onPress={() => router.replace("/onboarding/schedule")}
            className="min-h-[72px] flex-1 flex-row items-center justify-center gap-2 rounded-[20px] border border-brand-900/5 bg-white/80 px-3"
          >
            <MaterialCommunityIcons name="google" size={24} color="#4285F4" />
            <Text numberOfLines={1} className="text-[16px] font-bold text-ink">
              Google
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.replace("/onboarding/schedule")}
            className="min-h-[72px] flex-1 flex-row items-center justify-center gap-2 rounded-[20px] border border-brand-900/5 bg-white/80 px-3"
          >
            <MaterialCommunityIcons name="apple" size={24} color="#161616" />
            <Text numberOfLines={1} className="text-[16px] font-bold text-ink">
              Apple
            </Text>
          </Pressable>
        </View>

        <View className="mt-8 items-center gap-4">
          <Pressable onPress={() => router.push("/auth/sign-in")} className="flex-row items-center">
            <Text className="text-[16px] text-muted">Already have an account? </Text>
            <Text className="text-[16px] font-bold text-brand-700">Sign in</Text>
          </Pressable>

          <Text className="px-6 text-center text-[12px] leading-5 text-muted">
            By continuing, you agree to our Terms of Service and Privacy Policy.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
