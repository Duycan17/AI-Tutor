import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { listeningQuestion } from "@/src/data/app-data";

export default function ListeningQuestionScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState("B");

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
      contentClassName="items-center"
    >
      <Text className="mt-6 text-center text-[24px] font-extrabold tracking-[-0.8px] text-ink">
        {listeningQuestion.title}
      </Text>
      <Text className="mt-3 text-center text-[14px] leading-7 text-muted">
        {listeningQuestion.subtitle}
      </Text>

      <View
        className="mt-8 w-full rounded-[30px] bg-white/95 px-5 py-6"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="absolute left-3 top-3 h-12 w-12 items-center justify-center rounded-[16px] bg-[#C7F2D3]">
          <MaterialCommunityIcons name="waveform" size={22} color="#3D8C63" />
        </View>

        <View className="items-center pt-8">
          <View className="h-24 w-24 items-center justify-center rounded-full bg-[#10A63D]">
            <MaterialCommunityIcons name="play" size={34} color="#FFFFFF" />
          </View>
          <View className="mt-8 flex-row items-end gap-[6px]">
            {[8, 14, 20, 12, 16].map((height, index) => (
              <View key={index} className="w-[5px] rounded-full bg-[#82D89B]" style={{ height }} />
            ))}
          </View>
        </View>
      </View>

      <View className="mt-8 w-full gap-4">
        {listeningQuestion.options.map((option) => {
          const isSelected = selected === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => setSelected(option.id)}
              className={`rounded-[24px] px-5 py-5 ${
                isSelected ? "bg-[#067D32]" : "bg-[#EEF4F0]"
              }`}
            >
              <View className="flex-row items-center gap-4">
                <View className={`h-10 w-10 items-center justify-center rounded-full ${isSelected ? "bg-white" : "bg-white/90"}`}>
                  <Text className={`text-[14px] font-bold ${isSelected ? "text-[#067D32]" : "text-[#4D8E64]"}`}>
                    {option.id}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className={`text-[16px] ${isSelected ? "font-bold text-white" : "font-semibold text-ink"}`}>
                    {option.phrase}
                  </Text>
                  <Text className={`mt-1 text-[12px] ${isSelected ? "text-white/80" : "text-muted"}`}>
                    {option.translation}
                  </Text>
                </View>
                {isSelected ? (
                  <MaterialCommunityIcons name="check-circle" size={22} color="#FFFFFF" />
                ) : null}
              </View>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={() => router.push("/practice/listening-review")}
        className="mt-6 w-full rounded-[18px] bg-[#18BF53] py-5"
      >
        <Text className="text-center text-[18px] font-bold text-white">Check Answer</Text>
      </Pressable>
    </FlowScreen>
  );
}
