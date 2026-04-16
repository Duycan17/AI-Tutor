import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { writingPrompt } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function WritingPromptScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="Writing Prompt"
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-8 h-[260px] w-[210px] rounded-[28px] bg-[#EDF3EF] p-4">
        <View className="h-full overflow-hidden rounded-[22px] bg-[#D4D9D7]">
          <View className="absolute left-5 top-8 h-28 w-12 rounded-full bg-[#355B3F]" />
          <View className="absolute left-2 top-20 h-24 w-16 rounded-full bg-[#8E4B1B]" />
          <View className="absolute bottom-0 left-0 right-0 h-16 bg-[#9B6A44]" />
          <View className="absolute bottom-5 left-8 h-10 w-10 rounded-full bg-[#F7F6F2]" />
          <View className="absolute right-6 top-12 h-40 w-20 rounded-[12px] bg-[#F1F1EB]" />
          <View className="absolute bottom-4 right-4 h-12 w-12 items-center justify-center rounded-[14px] bg-white">
            <MaterialCommunityIcons name="square-edit-outline" size={24} color="#0D8A57" />
          </View>
        </View>
      </View>

      <Text className="mt-10 text-[14px] font-medium tracking-[2px] text-muted">
        {writingPrompt.eyebrow}
      </Text>
      <Text className="mt-4 text-center text-[30px] font-extrabold tracking-[-1px] text-ink">
        {writingPrompt.title}
      </Text>

      <Pressable
        onPress={() => router.push("/practice/writing-editor")}
        className="mt-12 w-full flex-row items-center justify-center gap-2 rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-[18px] font-bold text-white">{writingPrompt.cta}</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
