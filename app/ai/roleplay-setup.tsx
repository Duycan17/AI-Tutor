import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { roleplaySetup } from "@/src/data/app-data";

export default function RoleplaySetupScreen() {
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
      <Text className="mt-8 text-[14px] font-medium tracking-[1px] text-[#1B8A4E]">
        {roleplaySetup.eyebrow}
      </Text>
      <Text className="mt-2 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {roleplaySetup.title}
      </Text>

      <View className="mt-8 gap-5">
        {roleplaySetup.scenarios.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(item.route)}
            className="rounded-[26px] bg-white/95 px-5 py-5"
            style={{
              shadowColor: "#064E3B",
              shadowOpacity: 0.08,
              shadowRadius: 16,
              shadowOffset: { width: 0, height: 10 },
              elevation: 3,
            }}
          >
            <View className="flex-row items-center gap-4">
              <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#DFFAE7]">
                <MaterialCommunityIcons name={item.icon} size={24} color="#067647" />
              </View>
              <View>
                <Text className="text-[18px] font-bold text-ink">{item.title}</Text>
                <Text className="mt-1 text-[14px] text-muted">{item.subtitle}</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>

      <View className="mt-14 rounded-[28px] bg-[#D8EEE0] px-6 py-10">
        <Text className="text-center text-[14px] italic leading-8 text-[#5DA06B]">
          {roleplaySetup.quote}
        </Text>
      </View>
    </FlowScreen>
  );
}
