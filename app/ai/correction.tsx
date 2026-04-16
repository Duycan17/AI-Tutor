import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { aiCorrection } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function AiCorrectionScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title={aiCorrection.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <Text className="text-[14px] text-muted">Your sentence</Text>

      <View
        className="mt-4 rounded-[24px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 10 },
          elevation: 3,
        }}
      >
        <Text className="text-[18px] leading-8 text-ink">
          I have <Text className="rounded bg-[#FFD9D7] text-[#E15C59]">went</Text> to the library{"\n"}
          yesterday to study.
        </Text>
      </View>

      <View className="mt-8 flex-row items-center gap-3">
        <View className="h-8 w-8 items-center justify-center rounded-full bg-[#0E8D4B]">
          <MaterialCommunityIcons name="star-four-points" size={14} color="#FFFFFF" />
        </View>
        <Text className="text-[14px] font-bold text-[#14894D]">{aiCorrection.suggestionLabel}</Text>
      </View>

      <View className="mt-5 rounded-[26px] bg-[#EEF4F0] px-5 py-5">
        <View className="flex-row items-center justify-between">
          <Text className="text-[12px] font-semibold tracking-[1.5px] text-muted">
            {aiCorrection.correctionLabel}
          </Text>
          <View className="rounded-full bg-[#C8E7D2] px-3 py-1">
            <Text className="text-[10px] font-bold text-[#2B8A55]">{aiCorrection.tag}</Text>
          </View>
        </View>

        <View className="mt-5 flex-row items-center gap-4">
          <Text className="text-[30px] font-bold italic text-[#0D8A57]">{aiCorrection.from}</Text>
          <MaterialCommunityIcons name="arrow-right" size={22} color="#7D8883" />
          <Text className="text-[30px] font-extrabold text-ink">{aiCorrection.to}</Text>
        </View>

        <View className="mt-5 h-px bg-[#D5DEDA]" />
        <Text className="mt-5 text-[14px] leading-7 text-muted">{aiCorrection.note}</Text>
      </View>

      <Pressable
        onPress={() => router.push("/ai/error-breakdown")}
        className="mt-10 flex-row items-center justify-center gap-2 rounded-[16px] bg-[#0AA33B] py-5"
      >
        <Text className="text-[16px] font-bold text-white">Apply Correction</Text>
        <MaterialCommunityIcons name="check-circle-outline" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
