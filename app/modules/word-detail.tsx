import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";

const synonyms = ["Toughness", "Adaptability", "Fortitude", "Flexibility"];

export default function WordDetailScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="modules"
      header={
        <FlowHeader
          title="Verdant Scholar"
          leftIcon="arrow-left"
          onLeftPress={() => router.back()}
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
    >
      <Text className="text-[11px] font-bold tracking-[2px] text-[#5BA76F]">WORD OF THE DAY</Text>
      <Text className="mt-2 text-[28px] font-extrabold tracking-[-1px] text-ink">Resilience</Text>

      <View className="mt-3 flex-row items-center gap-3">
        <View className="rounded-full bg-[#9CC0AF] px-4 py-2">
          <Text className="text-[11px] font-bold text-brand-900">/rɪˈzɪl.i.əns/</Text>
        </View>
        <View className="h-10 w-10 items-center justify-center rounded-full bg-[#0AA33B]">
          <MaterialCommunityIcons name="volume-high" size={18} color="#FFFFFF" />
        </View>
      </View>

      <View className="mt-6 rounded-[28px] bg-white/95 px-5 py-5">
        <Text className="text-[12px] font-bold tracking-[2px] text-muted">DEFINITION</Text>
        <Text className="mt-4 text-[18px] font-medium leading-8 text-ink">
          The capacity to withstand or to recover quickly from difficulties; toughness.
        </Text>
        <View className="mt-4 flex-row gap-2">
          <View className="rounded-full bg-[#EEF4F0] px-4 py-2">
            <Text className="text-[12px] font-semibold text-muted">Noun</Text>
          </View>
          <View className="rounded-full bg-[#EEF4F0] px-4 py-2">
            <Text className="text-[12px] font-semibold text-muted">Abstract</Text>
          </View>
        </View>
      </View>

      <View className="mt-4 flex-row gap-4">
        <View className="flex-1 rounded-[24px] bg-[#EEF4F0] px-4 py-4">
          <Text className="text-[12px] font-bold tracking-[2px] text-muted">ORIGIN</Text>
          <Text className="mt-3 text-[14px] leading-6 text-ink">
            Latin <Text className="font-bold italic">resiliens</Text>, from{" "}
            <Text className="font-bold italic">resilire</Text> &apos;to leap back&apos;.
          </Text>
        </View>

        <View className="w-[118px] items-center justify-center rounded-[24px] bg-[#EEF4F0] px-4 py-4">
          <View className="h-16 w-16 items-center justify-center rounded-full border-[4px] border-brand-700">
            <Text className="text-[18px] font-extrabold text-brand-700">B2</Text>
          </View>
          <Text className="mt-3 text-[10px] font-bold tracking-[2px] text-muted">COMPLEXITY</Text>
        </View>
      </View>

      <View className="mt-4 overflow-hidden rounded-[24px] bg-[#181C1A] px-5 py-5">
        <View className="absolute -left-6 top-0 h-36 w-8 rotate-[-35deg] bg-white/90" />
        <View className="absolute left-24 top-0 h-36 w-3 rotate-[-35deg] bg-white/90" />
        <Text className="text-center text-[12px] tracking-[2px] text-white/60">RESILIENCE</Text>
        <Text className="mt-20 text-[14px] font-medium italic leading-7 text-white">
          &quot;The oak fought the wind and broke, the willow bent when it must and survived.&quot;
        </Text>
        <Text className="mt-3 text-[10px] font-bold tracking-[2px] text-white/70">- ROBERT JORDAN</Text>
      </View>

      <View className="mt-4 rounded-[24px] bg-white/95 px-5 py-5">
        <Text className="text-[12px] font-bold tracking-[2px] text-muted">IN CONTEXT</Text>
        <View className="mt-4 gap-4">
          <Text className="border-l-[3px] border-[#62F58A] pl-4 text-[14px] leading-7 text-ink">
            &quot;His resilience in the face of adversity was truly inspiring to the entire team.&quot;
          </Text>
          <Text className="border-l-[3px] border-[#DDE4E0] pl-4 text-[14px] leading-7 text-ink">
            &quot;The ecological resilience of the rainforest allows it to heal after natural disasters.&quot;
          </Text>
        </View>
      </View>

      <View className="mt-4 rounded-[24px] bg-[#EEF4F0] px-5 py-5">
        <Text className="text-[12px] font-bold tracking-[2px] text-muted">SYNONYMS</Text>
        <View className="mt-4 flex-row flex-wrap gap-3">
          {synonyms.map((item) => (
            <View key={item} className="rounded-full bg-white px-4 py-2">
              <Text className="text-[13px] font-semibold text-[#4C8F61]">{item}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="mt-6 gap-3">
        <Pressable
          onPress={() => router.push("/ai/examples")}
          className="rounded-[18px] bg-[#0AA33B] py-4"
        >
          <Text className="text-center text-[16px] font-bold text-white">AI Example</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push("/practice/quiz")}
          className="rounded-[18px] bg-white/95 py-4"
        >
          <Text className="text-center text-[16px] font-bold text-brand-900">Take Quiz</Text>
        </Pressable>
      </View>
    </FlowScreen>
  );
}
