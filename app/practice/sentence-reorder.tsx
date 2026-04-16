import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { sentenceReorder } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function SentenceReorderScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title={sentenceReorder.title}
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <View className="items-center">
        <View className="h-16 w-16 items-center justify-center rounded-full border-[5px] border-[#DCE5E0]">
          <Text className="text-[14px] font-bold text-brand-900">
            {sentenceReorder.current}/{sentenceReorder.total}
          </Text>
        </View>
      </View>

      <Text className="mt-10 text-[24px] font-extrabold text-ink">{sentenceReorder.prompt}</Text>

      <View className="mt-5 flex-row items-center gap-3">
        <View className="h-12 w-12 items-center justify-center rounded-full bg-[#A7C4AF]">
          <MaterialCommunityIcons name="volume-high" size={22} color="#0D8A57" />
        </View>
        <Text className="flex-1 text-[18px] italic leading-8 text-ink">{sentenceReorder.phrase}</Text>
      </View>

      <View className="mt-6 rounded-[24px] bg-[#EEF4F0] p-4">
        <View className="flex-row gap-3">
          {sentenceReorder.placed.map((item) => (
            <View key={item} className="rounded-[10px] bg-white px-4 py-3">
              <Text className="text-[16px] font-medium text-[#404843]">{item}</Text>
            </View>
          ))}
        </View>
        <View className="mt-8 h-24 rounded-[18px] bg-[#EEF4F0]">
          <MaterialCommunityIcons
            name="sort-variant"
            size={24}
            color="#CCD4D0"
            style={{ position: "absolute", right: 8, bottom: 8 }}
          />
        </View>
      </View>

      <View className="mt-10 flex-row flex-wrap gap-4">
        {sentenceReorder.options.map((item, index) => (
          <View
            key={`${item}-${index}`}
            className={`rounded-[12px] px-5 py-3 ${
              index >= 4 ? "bg-[#EEF4F0]" : "bg-white/95"
            }`}
            style={{
              minWidth: index === 2 ? 54 : 96,
              shadowColor: index >= 4 ? "transparent" : "#064E3B",
              shadowOpacity: index >= 4 ? 0 : 0.06,
              shadowRadius: 10,
              shadowOffset: { width: 0, height: 6 },
              elevation: index >= 4 ? 0 : 2,
            }}
          >
            <Text className={`text-center text-[16px] font-semibold ${index >= 4 ? "text-[#C0C9C4]" : "text-ink"}`}>
              {item}
            </Text>
          </View>
        ))}
      </View>

      <Pressable
        onPress={() => router.push("/practice/writing-prompt")}
        className="mt-auto rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-center text-[18px] font-bold text-white">Submit</Text>
      </Pressable>
    </FlowScreen>
  );
}
