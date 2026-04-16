import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { ActionRowCard, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { aiTutorActions } from "@/src/data/app-data";

export default function AiTutorScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" avatarLabel="AI" />}>
      <View className="items-center gap-4">
        <View className="h-28 w-28 items-center justify-center rounded-[32px] bg-brand-100">
          <MaterialCommunityIcons name="head-question-outline" size={52} color="#067647" />
        </View>
        <Text className="text-[54px] font-extrabold tracking-[-2px] text-ink">AI Tutor</Text>
        <Text className="max-w-[320px] text-center text-[20px] leading-8 text-muted">
          Welcome back. Ready to continue your language journey today?
        </Text>
      </View>

      <View className="mt-10 gap-4">
        {aiTutorActions.map((action) => (
          <ActionRowCard
            key={action.id}
            title={action.title}
            subtitle={action.subtitle}
            icon={action.icon}
            badge={action.badge}
            featured={action.featured}
            onPress={() => router.push(action.route)}
          />
        ))}
      </View>

      <SoftCard className="mt-8 flex-row items-center gap-3 rounded-full px-6 py-5">
        <MaterialCommunityIcons name="lightbulb-on-outline" size={22} color="#245244" />
        <Text className="flex-1 text-lg font-semibold text-brand-900">
          Try saying: &quot;Bonjour, comment ça va?&quot;
        </Text>
      </SoftCard>
    </ScreenShell>
  );
}
