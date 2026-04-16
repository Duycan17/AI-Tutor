import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { lessonReader } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function LessonReaderScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title={lessonReader.title}
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <View className="items-center">
        <View className="h-16 w-16 items-center justify-center rounded-full border-[5px] border-[#DCE5E0]">
          <Text className="text-[12px] font-bold text-brand-700">{lessonReader.progress}%</Text>
        </View>
      </View>

      <View className="mt-6 h-28 overflow-hidden rounded-[24px] bg-[#A8B5C7]">
        <View className="absolute -left-2 top-2 h-24 w-40 rounded-full bg-[#5FF1FF]/60" />
        <View className="absolute left-24 top-0 h-28 w-24 rotate-[20deg] rounded-full bg-[#47505C]/55" />
        <View className="absolute right-8 top-5 h-20 w-14 rounded-full bg-[#5FF1FF]/65" />
      </View>

      <View className="mt-6">
        <View className="self-start rounded-full bg-[#A9C5AF] px-4 py-2">
          <Text className="text-[10px] font-bold tracking-[2px] text-brand-900">
            {lessonReader.eyebrow}
          </Text>
        </View>
        <Text className="mt-4 text-[24px] font-extrabold leading-8 tracking-[-0.8px] text-ink">
          Actions with a{"\n"}
          <Text className="italic text-[#158C4E]">lasting bridge</Text> to now.
        </Text>
        <Text className="mt-4 text-[14px] leading-7 text-muted">{lessonReader.body}</Text>
      </View>

      <View
        className="mt-6 rounded-[30px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-center gap-3">
          <View className="h-11 w-11 items-center justify-center rounded-full bg-[#62F58A]">
            <MaterialCommunityIcons name="book-open-page-variant-outline" size={20} color="#067647" />
          </View>
          <View>
            <Text className="text-[12px] font-bold tracking-[2px] text-muted">
              {lessonReader.structureLabel}
            </Text>
            <Text className="text-[14px] font-semibold leading-6 text-ink">
              {lessonReader.structure}
            </Text>
          </View>
        </View>

        <View className="mt-5 rounded-[20px] bg-[#EEF4F0] p-4">
          <Text className="text-[16px] leading-7 text-ink">
            &quot;I <Text className="rounded bg-[#DFFAE7] text-[#198A52]">{lessonReader.exampleHighlight}</Text>
            {" "}here since 2010.&quot;
          </Text>
          <View className="mt-4 flex-row gap-2">
            {lessonReader.tags.map((tag) => (
              <View key={tag} className="rounded-full bg-[#DDE4E0] px-3 py-1">
                <Text className="text-[10px] font-medium text-muted">{tag}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/practice/rule-summary")}
        className="mt-8 flex-row items-center justify-center gap-2 rounded-[18px] bg-[#0AA33B] py-5"
      >
        <Text className="text-[18px] font-bold text-white">Continue</Text>
        <MaterialCommunityIcons name="arrow-right" size={18} color="#FFFFFF" />
      </Pressable>
    </FlowScreen>
  );
}
