import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { saveWriting } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function SaveWritingScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title={saveWriting.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-14 h-36 w-36 items-center justify-center rounded-[28px] bg-[#0AA33B]">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-white">
          <MaterialCommunityIcons name="check" size={32} color="#0AA33B" />
        </View>
      </View>

      <Text className="mt-10 text-[30px] font-extrabold tracking-[-1px] text-ink">
        {saveWriting.headline}
      </Text>
      <Text className="mt-2 text-[18px] text-muted">{saveWriting.subtitle}</Text>

      <View className="mt-10 w-full rounded-[24px] bg-white/90 px-5 py-5">
        <View className="flex-row items-center gap-4">
          <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-[#EEF4F0]">
            <MaterialCommunityIcons name="book-open-variant" size={22} color="#60716A" />
          </View>
          <View className="flex-1">
            <Text className="text-[14px] font-semibold text-ink">{saveWriting.cardTitle}</Text>
            <Text className="mt-1 text-[12px] leading-5 text-muted">{saveWriting.cardBody}</Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/(tabs)/modules")}
        className="mt-12 w-full rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-center text-[18px] font-bold text-white">Go Home</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/ai/error-breakdown")} className="mt-8 flex-row items-center gap-2">
        <MaterialCommunityIcons name="sparkles" size={18} color="#0D8A57" />
        <Text className="text-[16px] font-semibold text-[#0D8A57]">Review AI Notes</Text>
      </Pressable>
    </FlowScreen>
  );
}
