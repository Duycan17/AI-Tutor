import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { reviewPlan } from "@/src/data/app-data";

export default function ReviewPlanScreen() {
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
      <Text className="mt-4 text-[12px] font-bold tracking-[3px] text-[#77A685]">
        {reviewPlan.eyebrow}
      </Text>
      <Text className="mt-3 text-[36px] font-extrabold tracking-[-1px] text-ink">
        {reviewPlan.title}
      </Text>
      <Text className="mt-3 text-[14px] leading-7 text-muted">{reviewPlan.subtitle}</Text>

      <View className="mt-10 items-center">
        <View className="h-52 w-52 items-center justify-center rounded-full border-[8px] border-[#E0E5E2]">
          <Text className="text-[36px] font-extrabold text-ink">{reviewPlan.mastery}%</Text>
          <Text className="text-[10px] font-bold tracking-[2px] text-muted">MASTERY</Text>
        </View>
      </View>

      <View className="mt-10 gap-4">
        {reviewPlan.items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => router.push(item.id === "speak5" ? "/practice/speaking-intro" : "/practice/mistake-notebook")}
            className="flex-row items-center rounded-[24px] bg-white/95 px-5 py-5"
          >
            <View className="h-12 w-12 items-center justify-center rounded-full bg-[#DFFAE7]">
              <MaterialCommunityIcons name={item.icon} size={22} color="#0E8D4B" />
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-[16px] font-bold text-ink">{item.title}</Text>
              <Text className="mt-1 text-[12px] text-muted">{item.subtitle}</Text>
            </View>
            <View className={`h-8 w-8 items-center justify-center rounded-[10px] border ${item.done ? "border-[#0E8D4B] bg-[#0E8D4B]" : "border-[#B5C1BC] bg-white"}`}>
              {item.done ? (
                <MaterialCommunityIcons name="check" size={18} color="#FFFFFF" />
              ) : null}
            </View>
          </Pressable>
        ))}
      </View>
    </FlowScreen>
  );
}
