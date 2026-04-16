import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { aiSuggestions } from "@/src/data/app-data";

export default function SuggestionsScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="ai"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
    >
      <Text className="mt-4 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {aiSuggestions.title}
      </Text>
      <Text className="mt-2 text-[14px] text-muted">{aiSuggestions.subtitle}</Text>

      <View className="mt-8 gap-5">
        <View className="rounded-[30px] bg-white/95 px-5 py-5">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-[#EEF4F0]">
            <MaterialCommunityIcons name="history" size={22} color="#60716A" />
          </View>
          <Text className="mt-8 text-[18px] font-bold text-ink">{aiSuggestions.cards[0].title}</Text>
          <Text className="mt-2 text-[12px] text-muted">{aiSuggestions.cards[0].subtitle}</Text>
          <View className="mt-4 flex-row gap-3">
            <View className="rounded-full bg-[#A9C5AF] px-4 py-2">
              <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">GRAMMAR</Text>
            </View>
            <View className="rounded-full bg-[#EEF4F0] px-4 py-2">
              <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">10 MIN</Text>
            </View>
          </View>
        </View>

        <View className="rounded-[30px] bg-[#EEF4F0] px-5 py-5">
          <View className="flex-row items-center justify-between">
            <View className="h-12 w-12 items-center justify-center rounded-full bg-white/95">
              <MaterialCommunityIcons name="book-open-variant" size={22} color="#0E8D4B" />
            </View>
            <View className="h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#0E8D4B]">
              <Text className="text-[10px] font-bold text-[#0E8D4B]">75%</Text>
            </View>
          </View>
          <Text className="mt-8 text-[18px] font-bold text-ink">{aiSuggestions.cards[1].title}</Text>
          <Text className="mt-2 text-[12px] text-muted">{aiSuggestions.cards[1].subtitle}</Text>
        </View>
      </View>

      <View className="mt-5 rounded-[24px] bg-[#DDEEE3] px-5 py-5">
        <View className="flex-row items-center gap-3">
          <MaterialCommunityIcons name="sparkles" size={18} color="#0E8D4B" />
          <Text className="flex-1 text-[13px] font-semibold leading-6 text-[#398655]">
            {aiSuggestions.note}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/ai/save-response")}
        className="mt-8 rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-center text-[14px] font-bold text-white">Continue Learning</Text>
      </Pressable>
    </FlowScreen>
  );
}
