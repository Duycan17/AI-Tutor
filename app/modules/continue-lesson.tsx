import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import {
  DashboardPrimaryButton,
  DashboardShell,
} from "@/src/components/dashboard-shell";
import { continueLesson } from "@/src/data/app-data";

export default function ContinueLessonScreen() {
  const router = useRouter();

  return (
    <DashboardShell accessory={{ type: "avatar", label: "EF" }} contentClassName="items-center">
      <View className="mt-4 h-[430px] w-full max-w-[320px] overflow-hidden rounded-[34px] bg-[#0E1414]">
        <View className="absolute inset-0 bg-white/5" />
        <View className="absolute bottom-0 left-0 right-0 h-40 bg-white/60" />
        <View className="absolute right-6 top-6 h-20 w-20 items-center justify-center rounded-full bg-white">
          <View className="h-14 w-14 items-center justify-center rounded-full border-[5px] border-brand-700">
            <Text className="text-[18px] font-bold text-brand-700">{continueLesson.progress}%</Text>
          </View>
        </View>
        <View className="absolute inset-0 items-center justify-center">
          <View className="h-44 w-44 rounded-full bg-white/10" />
          <MaterialCommunityIcons
            name="account-tie"
            size={180}
            color="#D8E0DA"
            style={{ position: "absolute", bottom: 40 }}
          />
        </View>
      </View>

      <Text className="mt-10 text-[14px] font-bold tracking-[2.5px] text-muted">
        {continueLesson.eyebrow}
      </Text>
      <Text className="mt-4 text-center text-[48px] font-extrabold leading-[50px] tracking-[-1.6px] text-ink">
        {continueLesson.title}
      </Text>
      <Text className="mt-5 max-w-[320px] text-center text-[18px] leading-8 text-muted">
        {continueLesson.description}
      </Text>

      <DashboardPrimaryButton
        label="Continue Lesson"
        className="mt-12 w-full"
        onPress={() => router.push("/practice/grammar-modules")}
      />
    </DashboardShell>
  );
}
