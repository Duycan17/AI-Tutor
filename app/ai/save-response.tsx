import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowScreen } from "@/src/components/flow-chrome";
import { aiSaveResponse } from "@/src/data/app-data";

export default function SaveResponseScreen() {
  const router = useRouter();

  return (
    <FlowScreen activeTab="ai" contentClassName="items-center">
      <Pressable
        onPress={() => router.back()}
        className="self-end h-12 w-12 items-center justify-center rounded-full bg-[#EEF4F0]"
      >
        <MaterialCommunityIcons name="close" size={22} color="#4B5A55" />
      </Pressable>

      <View className="mt-12 h-36 w-36 items-center justify-center rounded-full bg-[#10A63D]">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-white">
          <MaterialCommunityIcons name="check" size={32} color="#10A63D" />
        </View>
      </View>
      <View className="absolute right-[92px] top-[170px] h-14 w-14 rotate-[12deg] items-center justify-center rounded-[16px] bg-[#A7C4AF]">
        <MaterialCommunityIcons name="book-open-variant" size={24} color="#60716A" />
      </View>

      <Text className="mt-10 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {aiSaveResponse.title}
      </Text>
      <Text className="mt-3 text-center text-[16px] leading-8 text-muted">
        The response has been safely{"\n"}stored in your notebook.
      </Text>

      <View className="mt-16 w-full rounded-[24px] bg-white/90 px-5 py-5">
        <View className="flex-row items-center gap-4">
          <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-brand-900">
            <MaterialCommunityIcons name="notebook-outline" size={26} color="#FFFFFF" />
          </View>
          <View>
            <Text className="text-[12px] font-bold tracking-[2px] text-[#0E8D4B]">
              {aiSaveResponse.notebookLabel}
            </Text>
            <Text className="mt-1 text-[16px] font-semibold text-ink">
              {aiSaveResponse.notebookTitle}
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/ai/history")}
        className="mt-8 w-full rounded-[18px] bg-[#10A63D] py-5"
      >
        <Text className="text-center text-[16px] font-bold text-white">View Notebook</Text>
      </Pressable>
      <Pressable onPress={() => router.push("/ai/roleplay-chat")} className="mt-8">
        <Text className="text-[14px] font-medium text-muted">Back to Session</Text>
      </Pressable>
    </FlowScreen>
  );
}
