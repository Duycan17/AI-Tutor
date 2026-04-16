import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { errorBreakdown } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function ErrorBreakdownScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title={errorBreakdown.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <View className="rounded-[22px] bg-white/65 px-5 py-5">
        <Text className="text-[14px] text-muted">Original</Text>
        <Text className="mt-3 text-[18px] leading-8 text-ink">
          I <Text className="rounded bg-[#FFD9D7] text-[#E15C59]">has</Text> been learning English for{"\n"}
          three years.
        </Text>
      </View>

      <View className="mt-4 rounded-[22px] bg-[#E8F6EE] px-5 py-5">
        <Text className="text-[14px] font-bold text-[#198A52]">Corrected</Text>
        <Text className="mt-3 text-[18px] font-semibold leading-8 text-ink">
          I <Text className="rounded bg-[#DFFAE7] text-[#198A52]">have</Text> been learning English for{"\n"}
          three years.
        </Text>
      </View>

      <View
        className="mt-6 rounded-[28px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 10 },
          elevation: 3,
        }}
      >
        <View className="flex-row items-center gap-3">
          <View className="h-11 w-11 items-center justify-center rounded-full bg-[#EEF4F0]">
            <MaterialCommunityIcons name="sparkles" size={18} color="#62726C" />
          </View>
          <View>
            <Text className="text-[16px] font-bold text-ink">{errorBreakdown.ruleTitle}</Text>
            <Text className="text-[12px] font-bold tracking-[2px] text-muted">
              {errorBreakdown.ruleTag}
            </Text>
          </View>
        </View>

        <Text className="mt-5 text-[14px] leading-7 text-muted">{errorBreakdown.ruleBody}</Text>

        <View className="mt-5 flex-row gap-4">
          {errorBreakdown.groups.map((group, index) => (
            <View
              key={group.id}
              className={`flex-1 rounded-[18px] px-4 py-4 ${
                index === 1 ? "bg-[#E4F2E8]" : "bg-[#EEF4F0]"
              }`}
            >
              <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">{group.label}</Text>
              <Text className={`mt-3 text-[16px] font-bold ${index === 1 ? "text-[#198A52]" : "text-ink"}`}>
                {group.subject}
              </Text>
              <Text className={`mt-2 text-[24px] font-extrabold ${index === 1 ? "text-[#198A52]" : "text-ink"}`}>
                {group.verb}
              </Text>
            </View>
          ))}
        </View>

        <View className="mt-5 rounded-[18px] bg-[#EEF4F0] px-4 py-4">
          <View className="flex-row items-start gap-2">
            <MaterialCommunityIcons name="lightbulb-on-outline" size={16} color="#7B8882" />
            <Text className="flex-1 text-[12px] leading-6 text-muted">{errorBreakdown.reminder}</Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/save-writing")}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-[16px] font-bold text-white">Got it, thanks!</Text>
        <MaterialCommunityIcons name="check-circle-outline" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
