import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { translationContext } from "@/src/data/app-data";

export default function TranslationContextScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          onLeftPress={() => router.back()}
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
    >
      <Text className="mt-2 text-[10px] font-bold tracking-[2px] text-[#74A482]">
        {translationContext.eyebrow}
      </Text>
      <Text className="mt-2 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {translationContext.title}
      </Text>

      <View
        className="mt-6 rounded-[30px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-center gap-3">
          <View className="rounded-full bg-[#A9C5AF] px-4 py-2">
            <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">
              {translationContext.sourceTag}
            </Text>
          </View>
          <MaterialCommunityIcons name="volume-high" size={14} color="#7A8782" />
        </View>
        <Text className="mt-6 text-[28px] font-medium text-ink">{translationContext.sourceText}</Text>
        <Text className="mt-4 text-[14px] italic text-muted">{translationContext.sourceNote}</Text>
      </View>

      <View className="mt-3 items-center">
        <View className="h-9 w-9 items-center justify-center rounded-full bg-[#18BF53]">
          <MaterialCommunityIcons name="translate" size={18} color="#FFFFFF" />
        </View>
      </View>

      <View className="mt-3 rounded-[28px] bg-[#EEF4F0] px-5 py-5">
        <View className="self-start rounded-full bg-[#DDE4E0] px-4 py-2">
          <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">
            {translationContext.targetTag}
          </Text>
        </View>
        <Text className="mt-6 text-[20px] font-semibold leading-9 text-[#178A4F]">
          {translationContext.targetText}
        </Text>
      </View>

      <View className="mt-6 rounded-[28px] bg-white/95 px-5 py-5">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons name="sparkles" size={18} color="#0E8D4B" />
          <Text className="text-[14px] font-bold text-ink">{translationContext.contextTitle}</Text>
        </View>
        <Text className="mt-4 border-l-[3px] border-[#0E8D4B] pl-4 text-[14px] leading-8 text-muted">
          This untranslatable word captures the{"\n"}Japanese aesthetic of{" "}
          <Text className="font-bold italic text-[#0E8D4B]">wabi-sabi</Text>-finding{"\n"}beauty in the transient nature of light and{"\n"}shadow. It emphasizes a moment of quiet{"\n"}connection with nature.
        </Text>
      </View>

      <View className="mt-5 flex-row gap-3">
        {translationContext.chips.map((chip, index) => (
          <View key={chip} className="rounded-full bg-[#DDEEE3] px-4 py-3">
            <Text className="text-[11px] font-bold text-muted">{chip}</Text>
          </View>
        ))}
      </View>
    </FlowScreen>
  );
}
