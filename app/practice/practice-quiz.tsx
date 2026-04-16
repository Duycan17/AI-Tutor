import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { grammarPractice } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function PracticeQuizScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title={grammarPractice.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <View className="mt-2 flex-row items-center justify-between">
        <View className="flex-row gap-2">
          {Array.from({ length: grammarPractice.total }).map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full ${index < grammarPractice.current ? "bg-[#0F8E4A]" : "bg-[#D7DFDB]"}`}
              style={{ width: index < grammarPractice.current ? 28 : 24 }}
            />
          ))}
        </View>
        <Text className="text-[16px] font-bold text-brand-700">
          {grammarPractice.current}/{grammarPractice.total}
        </Text>
      </View>

      <Text className="mt-10 text-[18px] font-medium leading-9 text-muted">
        {grammarPractice.prompt}
      </Text>

      <Text className="mt-10 text-[32px] font-extrabold leading-[54px] text-ink">
        She <Text className="text-[#0F8E4A]">_____</Text> finished{"\n"}her thesis.
      </Text>

      <View className="mt-12 flex-row flex-wrap gap-4">
        {grammarPractice.options.map((option) => {
          const selected = option === grammarPractice.selected;

          return (
            <Pressable
              key={option}
              className={`h-20 items-center justify-center rounded-[22px] ${
                selected ? "border-2 border-[#0E8D4B] bg-[#F4F9F6]" : "bg-white/95"
              }`}
              style={{
                width: "47.5%",
                shadowColor: selected ? "transparent" : "#064E3B",
                shadowOpacity: selected ? 0 : 0.06,
                shadowRadius: 12,
                shadowOffset: { width: 0, height: 8 },
                elevation: selected ? 0 : 3,
              }}
            >
              <Text className={`text-[18px] ${selected ? "font-bold text-brand-700" : "font-semibold text-ink"}`}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={() => router.push("/practice/sentence-reorder")}
        className="mt-auto flex-row items-center justify-center gap-2 rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-[18px] font-bold text-white">Check</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
