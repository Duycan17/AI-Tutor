import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { writingEditor } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function WritingEditorScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title={writingEditor.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <View
        className="rounded-[22px] bg-white/95"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.06,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 10 },
          elevation: 3,
        }}
      >
        <View className="flex-row items-center justify-between rounded-t-[22px] bg-[#F6F8F6] px-4 py-3">
          <View className="flex-row gap-2">
            <View className="h-2 w-2 rounded-full bg-[#62F58A]" />
            <View className="h-2 w-2 rounded-full bg-[#62F58A]" />
            <View className="h-2 w-2 rounded-full bg-[#C2CEC8]" />
          </View>
          <Text className="text-[10px] font-bold tracking-[1.5px] text-[#B2BBB6]">
            MARKDOWN ENABLED
          </Text>
        </View>

        <View className="h-[360px] px-5 py-5">
          <Text className="text-[15px] text-[#D1D8D4]">{writingEditor.placeholder}</Text>
          <View className="absolute bottom-4 right-4 flex-row items-center gap-2 rounded-full bg-[#F1F5F2] px-4 py-2">
            <MaterialCommunityIcons name="sort-variant" size={16} color="#A5B1AB" />
            <Text className="text-[11px] font-medium text-muted">{writingEditor.words}</Text>
          </View>
        </View>
      </View>

      <View className="mt-5 flex-row gap-4">
        <View className="flex-1 rounded-[20px] bg-[#EEF4F0] px-4 py-4">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-[12px] bg-white/85">
              <MaterialCommunityIcons name="book-open-variant" size={18} color="#067647" />
            </View>
            <View>
              <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">TOPIC</Text>
              <Text className="text-[12px] font-semibold leading-4 text-ink">{writingEditor.topic}</Text>
            </View>
          </View>
        </View>

        <View className="flex-1 rounded-[20px] bg-[#EEF4F0] px-4 py-4">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-[12px] bg-white/85">
              <MaterialCommunityIcons name="timer-outline" size={18} color="#067647" />
            </View>
            <View>
              <Text className="text-[10px] font-bold tracking-[1.5px] text-muted">GOAL</Text>
              <Text className="text-[12px] font-semibold leading-4 text-ink">{writingEditor.goal}</Text>
            </View>
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/ai/correction")}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-[16px] bg-[#0AA33B] py-5"
      >
        <MaterialCommunityIcons name="sparkles" size={18} color="#FFFFFF" />
        <Text className="text-[18px] font-bold text-white">AI Review</Text>
      </Pressable>
    </FlowScreen>
  );
}
