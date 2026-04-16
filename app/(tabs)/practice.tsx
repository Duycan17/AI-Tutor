import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { practiceExploreItems, quickPracticeItems } from "@/src/data/app-data";

export default function PracticeScreen() {
  const router = useRouter();
  const practiceRows = [quickPracticeItems.slice(0, 2), quickPracticeItems.slice(2, 4)];

  return (
    <ScreenShell header={<AppHeader title="EnglishFlow" avatarLabel="EF" />}>
      <View className="gap-4">
        <Text className="text-[54px] font-extrabold leading-[54px] tracking-[-2px] text-ink">
          Ready to flow?
        </Text>
        <Text className="text-[20px] leading-8 text-muted">
          Pick a quick focus for your session.
        </Text>
      </View>

      <View className="mt-10 gap-4">
        {practiceRows.map((row, rowIndex) => (
          <View key={rowIndex} className="flex-row gap-4">
            {row.map((item) => (
              <Pressable
                key={item.id}
                className="flex-1"
                onPress={() => router.push(item.route)}
              >
                <SoftCard className="min-h-[168px] justify-between bg-[#EEF5F1] p-5">
                  <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-brand-100">
                    <MaterialCommunityIcons name={item.icon} size={28} color="#067647" />
                  </View>
                  <View className="gap-2">
                    <Text className="text-[11px] font-bold tracking-[2px] text-muted">
                      {item.eyebrow}
                    </Text>
                    <Text className="text-[22px] font-extrabold leading-7 text-ink">
                      {item.title}
                    </Text>
                  </View>
                </SoftCard>
              </Pressable>
            ))}
          </View>
        ))}
      </View>

      <SoftCard className="mt-8">
        <Text className="text-[28px] font-extrabold leading-10 text-ink">
          Weekly Digest: Business Idioms
        </Text>
        <Text className="mt-4 text-lg leading-8 text-muted">
          Master the language of the boardroom in just 10 minutes.
        </Text>
        <Pressable
          className="mt-6 flex-row items-center gap-2 self-start"
          onPress={() => router.push("/practice/flashcards")}
        >
          <Text className="text-base font-bold text-brand-900">Read more</Text>
          <MaterialCommunityIcons name="arrow-right" size={18} color="#064E3B" />
        </Pressable>
      </SoftCard>

      <View className="mt-8 gap-3">
        <Text className="text-sm font-bold tracking-[3px] text-muted">EXPLORE MORE</Text>
        {practiceExploreItems.map((item) => (
          <Pressable key={item.id} onPress={() => router.push(item.route)}>
            <SoftCard className="flex-row items-center gap-4 rounded-[28px] bg-[#F3F8F5] p-5">
              <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-brand-100">
                <MaterialCommunityIcons name={item.icon} size={26} color="#067647" />
              </View>
              <View className="min-w-0 flex-1 gap-1">
                <Text className="text-[20px] font-extrabold text-ink">{item.title}</Text>
                <Text className="text-sm leading-6 text-muted">{item.subtitle}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color="#7A8A84" />
            </SoftCard>
          </Pressable>
        ))}
      </View>
    </ScreenShell>
  );
}
