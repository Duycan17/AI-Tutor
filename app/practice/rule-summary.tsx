import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { ruleSummary } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function RuleSummaryScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="modules"
      header={
        <FlowHeader
          title={ruleSummary.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <View
        className="rounded-[30px] bg-white/95 px-6 py-6"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="h-8 w-2 rounded-full bg-[#0E8D4B]" />
        <Text className="mt-4 text-[12px] font-bold tracking-[2px] text-[#8DC49C]">
          {ruleSummary.eyebrow}
        </Text>
        <Text className="mt-4 text-[24px] font-extrabold leading-8 tracking-[-0.8px] text-ink">
          {ruleSummary.headline}
        </Text>
        <Text className="mt-4 text-[14px] leading-8 text-muted">{ruleSummary.copy}</Text>
      </View>

      <View className="mt-8 gap-5">
        {ruleSummary.examples.map((item) => (
          <View key={item.id} className="rounded-[24px] bg-[#EEF4F0] px-5 py-5">
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DFFAE7]">
                <MaterialCommunityIcons name={item.icon} size={18} color="#067647" />
              </View>
              <Text className="text-[11px] font-extrabold tracking-[2px] text-[#1E8A4E]">
                {item.label}
              </Text>
            </View>
            <Text className="mt-3 text-[16px] italic leading-7 text-ink">{item.sentence}</Text>
          </View>
        ))}
      </View>

      <Pressable
        onPress={() => router.push("/practice/practice-quiz")}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-[17px] font-bold text-white">Continue Journey</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
