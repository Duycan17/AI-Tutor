import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { nuanceAnalysis } from "@/src/data/app-data";

export default function AiNuanceScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" subtle />}
        />
      }
    >
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DFFAE7]">
          <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color="#067647" />
        </View>
        <View>
          <Text className="text-[11px] font-bold tracking-[2px] text-muted">AI TUTOR ANALYSIS</Text>
          <Text className="text-[24px] font-extrabold tracking-[-1px] text-ink">{nuanceAnalysis.title}</Text>
        </View>
      </View>

      <View className="mt-5 rounded-[28px] bg-white/95 px-5 py-5">
        <View className="absolute right-0 top-0 h-14 w-14 rounded-bl-[32px] rounded-tr-[28px] bg-[#F2F7F4]" />
        <View className="flex-row items-center gap-2">
          <Text className="text-[24px] font-extrabold text-brand-700">{nuanceAnalysis.pair[0]}</Text>
          <Text className="text-[16px] text-muted">vs.</Text>
          <Text className="text-[24px] font-extrabold text-brand-700">{nuanceAnalysis.pair[1]}</Text>
        </View>

        <View className="mt-6 gap-5">
          {nuanceAnalysis.cards.map((item, index) => (
            <View
              key={item.id}
              className={`border-l-[3px] pl-4 ${index === 1 ? "border-[#62F58A]" : "border-[#DDE4E0]"}`}
            >
              <View className="flex-row items-center gap-2">
                <Text className="text-[14px] font-bold text-ink">{item.word}</Text>
                <View className="rounded-full bg-[#EEF4F0] px-2 py-1">
                  <Text className="text-[10px] font-bold text-muted">{item.level}</Text>
                </View>
              </View>
              <Text className="mt-2 text-[14px] leading-7 text-muted">{item.description}</Text>
              <Text className="mt-2 text-[13px] italic text-[#6ABB79]">{item.example}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="mt-5 rounded-[26px] bg-[#EEF4F0] px-5 py-5">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons name="lightbulb" size={18} color="#067647" />
          <Text className="text-[16px] font-bold text-ink">{nuanceAnalysis.insightTitle}</Text>
        </View>
        <Text className="mt-4 text-[13px] leading-6 text-muted">
          Think of <Text className="font-bold text-brand-700">Big</Text> as a factual measurement.
        </Text>
        <Text className="mt-4 text-[13px] font-semibold leading-6 text-ink">
          <Text className="text-brand-700">Enormous</Text> adds an emotional weight. It suggests that the
          size is so significant it might be overwhelming or surprising.
        </Text>
      </View>

      <View className="mt-5 flex-row gap-4">
        <View className="h-28 flex-1 overflow-hidden rounded-[18px] bg-[#6C5072]">
          <View className="absolute -left-4 top-4 h-20 w-20 rounded-full bg-[#1CCAF6]/60" />
          <View className="absolute right-0 top-0 h-24 w-12 rounded-full bg-[#FF4FC3]/55" />
          <Text className="absolute bottom-3 left-3 text-[12px] font-bold tracking-[2px] text-white">SCALE I</Text>
        </View>
        <View className="h-28 flex-1 overflow-hidden rounded-[18px] bg-[#1E1716]">
          <View className="absolute left-8 top-3 h-20 w-20 rounded-full bg-[#FF7A1A]/55" />
          <View className="absolute right-4 top-5 h-16 w-10 rounded-full bg-[#D84B17]/65" />
          <Text className="absolute bottom-3 left-3 text-[12px] font-bold tracking-[2px] text-white">SCALE IV</Text>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/quiz")}
        className="mt-6 flex-row items-center justify-center gap-2 rounded-[18px] bg-[#0AA33B] py-4"
      >
        <Text className="text-[16px] font-bold text-white">Practice Nuance</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
