import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { aiHistory } from "@/src/data/app-data";

export default function HistoryScreen() {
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
        {aiHistory.title}
      </Text>
      <Text className="mt-2 text-[14px] text-muted">{aiHistory.subtitle}</Text>

      <View className="mt-6 flex-row items-center rounded-[18px] bg-white/95 px-5 py-4">
        <MaterialCommunityIcons name="magnify" size={20} color="#A2AEA8" />
        <Text className="ml-3 text-[14px] text-[#C0C9C4]">Search sessions...</Text>
      </View>

      <View className="mt-8 gap-4">
        {aiHistory.items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(item.id === "lit" ? "/ai/session" : "/ai/roleplay-chat")}
            className={`rounded-[24px] px-5 py-5 ${item.active ? "bg-white/95" : "bg-[#EEF4F0]"}`}
          >
            <View className="flex-row items-start gap-4">
              <View className={`h-12 w-12 items-center justify-center rounded-[16px] ${item.active ? "bg-[#E6F5EA]" : "bg-[#E5ECE8]"}`}>
                <MaterialCommunityIcons name={item.icon} size={22} color="#60716A" />
              </View>
              <View className="flex-1">
                <View className="flex-row items-center justify-between">
                  <Text className="text-[16px] font-bold text-ink">{item.title}</Text>
                  <View className={`rounded-full px-3 py-2 ${item.active ? "bg-[#DFFAE7]" : ""}`}>
                    <Text className={`text-[10px] font-bold ${item.active ? "text-[#1B8A4E]" : "text-muted"}`}>
                      {item.meta}
                    </Text>
                  </View>
                </View>
                <Text className="mt-2 text-[12px] leading-5 text-muted">{item.subtitle}</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </FlowScreen>
  );
}
