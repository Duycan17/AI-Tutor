import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { mistakeNotebook } from "@/src/data/app-data";

export default function MistakeNotebookScreen() {
  const router = useRouter();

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
    >
      <View className="rounded-[18px] bg-white/95 px-5 py-4">
        <View className="flex-row items-center gap-3">
          <MaterialCommunityIcons name="magnify" size={20} color="#A2AEA8" />
          <Text className="text-[16px] text-[#C0C9C4]">Search mistakes...</Text>
        </View>
      </View>

      <View className="mt-8 flex-row items-center justify-between">
        <Text className="text-[20px] font-bold text-ink">{mistakeNotebook.title}</Text>
        <Text className="text-[11px] font-semibold tracking-[1.5px] text-[#77A685]">
          {mistakeNotebook.count}
        </Text>
      </View>

      <View className="mt-6 gap-6">
        {mistakeNotebook.cards.map((card, index) => (
          <View key={card.id} className="rounded-[24px] bg-white/95 px-5 py-5">
            <View className="flex-row items-center justify-between">
              <View className="rounded-full bg-[#A9C5AF] px-4 py-2">
                <Text className="text-[10px] font-bold text-muted">{card.tag}</Text>
              </View>
              <MaterialCommunityIcons name="dots-horizontal" size={18} color="#C0C9C4" />
            </View>
            <Text className="mt-5 text-[16px] leading-8 text-ink">{card.question}</Text>
            <View className="mt-4 rounded-[14px] bg-[#FFE6E6] px-4 py-4">
              <View className="flex-row items-center gap-3">
                <MaterialCommunityIcons name="close-circle-outline" size={18} color="#E26B6B" />
                <Text className="text-[16px] text-[#E26B6B]">{card.wrong}</Text>
              </View>
            </View>
            <View className="mt-3 rounded-[14px] bg-[#DFFAE7] px-4 py-4">
              <View className="flex-row items-center gap-3">
                <MaterialCommunityIcons name="check-circle-outline" size={18} color="#0E8D4B" />
                <Text className="text-[16px] font-bold text-[#0E8D4B]">{card.correct}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <Pressable
        onPress={() => router.push("/practice/retake-quiz")}
        className="absolute bottom-28 right-6 h-16 w-16 items-center justify-center rounded-full bg-[#10A63D]"
      >
        <MaterialCommunityIcons name="play" size={26} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
