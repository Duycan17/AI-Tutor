import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { hintQuizState } from "@/src/data/app-data";

export default function HintStateScreen() {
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
      <View className="mt-2 h-1.5 w-full rounded-full bg-[#DCE4E0]">
        <View className="h-1.5 w-[78%] rounded-full bg-[#0E8D4B]" />
      </View>
      <Text className="mt-4 text-[10px] font-bold tracking-[1.5px] text-muted">
        {hintQuizState.lesson}
      </Text>
      <Text className="mt-2 text-[24px] font-bold text-ink">{hintQuizState.title}</Text>
      <Text className="mt-2 text-[14px] text-muted">{hintQuizState.subtitle}</Text>

      <View className="mt-8 rounded-[28px] bg-white/95 px-5 py-6">
        <Text className="text-[20px] italic leading-10 text-ink">
          &quot;By the time the train arrived,{"\n"}they{" "}
          <Text className="text-[#0E8D4B]">_________</Text> for two{"\n"}hours.&quot;
        </Text>
        <MaterialCommunityIcons
          name="book-open-page-variant-outline"
          size={30}
          color="#E0E4E2"
          style={{ position: "absolute", right: 18, top: 18 }}
        />
      </View>

      <View className="mt-8 gap-4">
        {hintQuizState.options.map((option) => (
          <Pressable key={option} className="self-start rounded-[16px] bg-white/95 px-5 py-4">
            <View className="flex-row items-center gap-4">
              <Text className="text-[16px] font-semibold text-ink">{option}</Text>
              <View className="h-7 w-7 rounded-full border border-[#CBD6D1]" />
            </View>
          </Pressable>
        ))}
      </View>

      <View className="mt-8 self-start rounded-[18px] bg-[#0E8D4B] px-5 py-4">
        <View className="flex-row items-start gap-3">
          <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color="#FFFFFF" />
          <Text className="text-[14px] leading-7 text-white">
            Think about a completed action{"\n"}in the past before another past{"\n"}action.
          </Text>
        </View>
      </View>

      <View className="mt-auto flex-row items-center gap-4">
        <Pressable
          onPress={() => router.push("/practice/confidence-rating")}
          className="flex-1 rounded-[18px] bg-[#10A63D] py-5"
        >
          <Text className="text-center text-[16px] font-bold text-white">Check Answer</Text>
        </Pressable>
        <Pressable className="h-16 w-16 items-center justify-center rounded-full bg-[#CFF6DA]">
          <MaterialCommunityIcons name="help-circle-outline" size={26} color="#2C6F48" />
        </Pressable>
      </View>
    </FlowScreen>
  );
}
