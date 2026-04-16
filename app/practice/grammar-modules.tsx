import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { grammarModules } from "@/src/data/app-data";

export default function GrammarModulesScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" mode="back" avatarLabel="EF" />}>
      <View className="gap-3">
        <Text className="text-sm font-bold tracking-[3px] text-muted">CURRICULUM</Text>
        <Text className="text-[44px] font-extrabold leading-[46px] tracking-[-2px] text-ink">
          Grammar Modules
        </Text>
      </View>

      <View className="mt-8 gap-4">
        {grammarModules.map((module) => (
          <Pressable key={module.id} onPress={() => router.push(module.route)}>
            <SoftCard className="flex-row items-center gap-4 rounded-[28px] bg-[#F3F8F5] p-5">
              <View className="h-16 w-16 items-center justify-center rounded-[20px] bg-brand-100">
                <MaterialCommunityIcons name={module.icon} size={28} color="#067647" />
              </View>
              <View className="flex-1 gap-1">
                <Text className="text-[22px] font-extrabold text-ink">{module.title}</Text>
                <Text className="text-base text-muted">{module.subtitle}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color="#7A8A84" />
            </SoftCard>
          </Pressable>
        ))}
      </View>

      <SoftCard className="mt-8">
        <Text className="text-sm font-bold tracking-[3px] text-muted">SMART TIP</Text>
        <Text className="mt-3 text-[22px] font-bold leading-8 text-ink">
          Review Past Continuous
        </Text>
        <Text className="mt-2 text-base leading-7 text-muted">
          Pair tense study with a short writing exercise so the structure sticks faster.
        </Text>
      </SoftCard>

      <PillButton
        label="Grammar Mastery"
        className="mt-8"
        onPress={() => router.push("/practice/quiz")}
      />
    </ScreenShell>
  );
}
