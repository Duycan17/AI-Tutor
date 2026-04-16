import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { PillButton, SoftCard } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";

const synonyms = ["Toughness", "Adaptability", "Fortitude", "Flexibility"];

export default function WordDetailScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="Verdant Scholar" mode="back" avatarLabel="VS" />}>
      <View className="gap-4">
        <Text className="text-sm font-semibold tracking-[3px] text-muted">WORD OF THE DAY</Text>
        <Text className="text-[62px] font-extrabold leading-[62px] tracking-[-2px] text-ink">
          Resilience
        </Text>
        <Text className="text-lg italic text-muted">/rɪˈzɪl.i.əns/</Text>
      </View>

      <View className="mt-10 gap-4">
        <SoftCard>
          <Text className="text-sm font-bold tracking-[3px] text-muted">DEFINITION</Text>
          <Text className="mt-4 text-[28px] font-bold leading-10 text-ink">
            The capacity to withstand or recover quickly from difficulties; toughness.
          </Text>
          <View className="mt-6 flex-row gap-3">
            <View className="rounded-full bg-brand-100 px-4 py-2">
              <Text className="font-semibold text-brand-900">Noun</Text>
            </View>
            <View className="rounded-full bg-brand-100 px-4 py-2">
              <Text className="font-semibold text-brand-900">Abstract</Text>
            </View>
            <View className="rounded-full bg-brand-100 px-4 py-2">
              <Text className="font-semibold text-brand-900">B2</Text>
            </View>
          </View>
        </SoftCard>

        <View className="flex-row gap-4">
          <SoftCard className="flex-1">
            <Text className="text-sm font-bold tracking-[3px] text-muted">ORIGIN</Text>
            <Text className="mt-4 text-lg leading-8 text-ink">
              Latin <Text className="italic">resiliens</Text>, from <Text className="italic">resilire</Text> "to leap back".
            </Text>
          </SoftCard>

          <SoftCard className="flex-1">
            <Text className="text-sm font-bold tracking-[3px] text-muted">COMPLEXITY</Text>
            <View className="mt-5 flex-row items-center gap-3">
              <Text className="text-[32px] font-extrabold text-brand-700">B2</Text>
              <MaterialCommunityIcons name="signal" size={28} color="#067647" />
            </View>
          </SoftCard>
        </View>

        <SoftCard>
          <Text className="text-sm font-bold tracking-[3px] text-muted">IN CONTEXT</Text>
          <View className="mt-5 gap-4">
            <Text className="text-lg leading-8 text-ink">
              "His resilience in the face of adversity was truly inspiring to the entire team."
            </Text>
            <Text className="text-lg leading-8 text-ink">
              "The ecological resilience of the rainforest allows it to heal after natural disasters."
            </Text>
          </View>
        </SoftCard>

        <SoftCard>
          <Text className="text-sm font-bold tracking-[3px] text-muted">SYNONYMS</Text>
          <View className="mt-5 flex-row flex-wrap gap-3">
            {synonyms.map((item) => (
              <View key={item} className="rounded-full bg-brand-100 px-4 py-3">
                <Text className="font-semibold text-brand-900">{item}</Text>
              </View>
            ))}
          </View>

          <Text className="mt-6 text-lg italic leading-8 text-muted">
            "The oak fought the wind and broke, the willow bent when it must and survived."
          </Text>
          <Text className="mt-2 text-xs font-bold tracking-[3px] text-muted">ROBERT JORDAN</Text>
        </SoftCard>
      </View>

      <View className="mt-8 gap-3">
        <PillButton label="AI Example" onPress={() => router.push("/ai/examples")} />
        <PillButton
          label="Take Quiz"
          variant="secondary"
          onPress={() => router.push("/practice/quiz")}
        />
      </View>
    </ScreenShell>
  );
}
