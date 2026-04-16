import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { aiTranslate } from "@/src/data/app-data";

export default function AiTranslateScreen() {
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
      contentClassName="items-center"
    >
      <View className="mt-8 h-24 w-24 items-center justify-center rounded-[28px] bg-[#E6F5EA]">
        <MaterialCommunityIcons name="head-question-outline" size={42} color="#067647" />
      </View>
      <Text className="mt-8 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {aiTranslate.title}
      </Text>
      <Text className="mt-4 max-w-[300px] text-center text-[16px] leading-8 text-muted">
        Translate with tone, context,{"\n"}and cleaner phrasing for messages{"\n"}or study notes.
      </Text>

      <Pressable
        onPress={() => router.push("/ai/translation-context")}
        className="mt-8 w-full rounded-[28px] bg-[#10A63D] px-5 py-5"
        style={{
          shadowColor: "#0E8D4B",
          shadowOpacity: 0.16,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-start justify-between">
          <MaterialCommunityIcons name="message-outline" size={24} color="#FFFFFF" />
          <View className="rounded-full bg-white/12 px-4 py-2">
            <Text className="text-[10px] font-bold tracking-[1.5px] text-white/70">
              {aiTranslate.primary.badge}
            </Text>
          </View>
        </View>
        <Text className="mt-6 text-[18px] font-bold text-white">{aiTranslate.primary.title}</Text>
        <Text className="mt-1 text-[12px] text-white/80">{aiTranslate.primary.subtitle}</Text>
      </Pressable>

      <View className="mt-5 w-full gap-4">
        {aiTranslate.secondary.map((item) => (
          <Pressable
            key={item.id}
            onPress={() =>
              router.push(item.id === "formal" ? "/ai/translation-context" : "/practice/recording")
            }
            className="rounded-[24px] bg-white/95 px-5 py-5"
            style={{
              shadowColor: "#064E3B",
              shadowOpacity: 0.08,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 10 },
              elevation: 3,
            }}
          >
            <View className="flex-row items-center gap-4">
              <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#EEF4F0]">
                <MaterialCommunityIcons name={item.icon} size={24} color="#60716A" />
              </View>
              <View>
                <Text className="text-[16px] font-bold text-ink">{item.title}</Text>
                <Text className="mt-1 text-[12px] text-muted">{item.subtitle}</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>

      <View className="mt-8 rounded-full bg-[#DDEEE3] px-5 py-3">
        <View className="flex-row items-center gap-2">
          <MaterialCommunityIcons name="lightbulb-on-outline" size={14} color="#60716A" />
          <Text className="text-[11px] font-semibold text-muted">
            Paste a sentence and ask for{"\n"}a friendlier or more professional tone.
          </Text>
        </View>
      </View>
    </FlowScreen>
  );
}
