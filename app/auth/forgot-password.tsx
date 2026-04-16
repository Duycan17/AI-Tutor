import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthField } from "@/src/components/auth-field";
import { BrandMark } from "@/src/components/brand-mark";
import { PillButton, SoftCard } from "@/src/components/cards";

export default function ForgotPasswordScreen() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <View className="absolute right-[-80px] top-0 h-72 w-72 rounded-full bg-brand-100/35" />
      <View className="absolute left-[-100px] bottom-0 h-96 w-96 rounded-full bg-brand-100/25" />

      <ScrollView
        className="flex-1"
        contentContainerClassName="grow px-5 pb-8 pt-4"
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center gap-3">
          <View className="min-w-0 flex-1">
            <BrandMark compact />
          </View>
          <Pressable
            onPress={() => router.replace("/auth/sign-in")}
            className="h-11 w-11 items-center justify-center rounded-full bg-white/60"
          >
            <MaterialCommunityIcons name="arrow-left" size={26} color="#4A5A55" />
          </Pressable>
        </View>

        <View className="mt-12 gap-4">
          <Text className="text-[44px] font-extrabold leading-[46px] tracking-[-2px] text-ink">
            Reset password
          </Text>
          <Text className="max-w-[320px] text-[18px] leading-7 text-muted">
            Enter the email linked to your account and we&apos;ll send a reset link.
          </Text>
        </View>

        <View className="mt-10 gap-7">
          <AuthField
            label="EMAIL ADDRESS"
            placeholder="name@example.com"
            icon="email-outline"
          />
        </View>

        <PillButton
          label="Send reset link"
          className="mt-10"
          onPress={() => router.push("/auth/sign-in")}
        />

        <SoftCard className="mt-8 rounded-[28px] bg-[#F3F8F5] p-5">
          <Text className="text-sm font-bold tracking-[3px] text-muted">TIP</Text>
          <Text className="mt-3 text-[18px] leading-7 text-ink">
            Check your spam folder too. The email usually arrives within a minute.
          </Text>
        </SoftCard>
      </ScrollView>
    </SafeAreaView>
  );
}
