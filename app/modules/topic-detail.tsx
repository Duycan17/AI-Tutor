import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { topicDetail } from "@/src/data/app-data";

export default function TopicDetailScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="modules"
      header={
        <FlowHeader
          title={topicDetail.title}
          titleCentered
          leftIcon="arrow-left"
          onLeftPress={() => router.back()}
          rightAccessory={<HeaderAvatar icon="account" subtle />}
        />
      }
    >
      <View className="rounded-[30px] bg-[#EEF4F0] px-5 py-5">
        <Text className="text-[12px] font-bold tracking-[2px] text-muted">CURRENT MASTERY</Text>
        <View className="mt-3 flex-row items-end gap-2">
          <Text className="text-[46px] font-extrabold leading-none text-ink">
            {topicDetail.mastery}%
          </Text>
          <Text className="mb-1 text-[16px] text-muted">complete</Text>
        </View>
        <View className="mt-4 h-3 rounded-full bg-[#DDE7E2]">
          <View
            className="h-3 rounded-full bg-[#18BF53]"
            style={{ width: `${topicDetail.mastery}%` }}
          />
        </View>
        <View className="mt-4 flex-row items-center justify-between">
          <Text className="text-[12px] font-semibold text-muted">
            {topicDetail.learned}/{topicDetail.total} Words Learned
          </Text>
          <Text className="text-[12px] font-semibold text-brand-700">
            {topicDetail.remaining} to go
          </Text>
        </View>
      </View>

      <View className="mt-8 flex-row items-center justify-between">
        <Text className="text-[18px] font-extrabold text-ink">Vocabulary Deck</Text>
        <MaterialCommunityIcons name="tune-vertical" size={22} color="#067647" />
      </View>

      <View className="mt-4 gap-4">
        {topicDetail.words.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={!item.locked ? () => router.push("/practice/flashcards") : undefined}
            className={`flex-row items-center rounded-[26px] px-5 py-5 ${
              item.locked ? "bg-[#EDF2EF]/90" : "bg-white/95"
            }`}
            style={{
              shadowColor: item.locked ? "transparent" : "#064E3B",
              shadowOpacity: item.locked ? 0 : 0.06,
              shadowRadius: 18,
              shadowOffset: { width: 0, height: 10 },
              elevation: item.locked ? 0 : 3,
            }}
          >
            <View
              className={`h-14 w-14 items-center justify-center rounded-[18px] ${
                item.locked ? "bg-[#E5ECE8]" : "bg-[#DFFAE7]"
              }`}
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={24}
                color={item.locked ? "#98A4A0" : "#067647"}
              />
            </View>

            <View className="ml-4 flex-1">
              <Text className={`text-[16px] font-bold ${item.locked ? "text-[#8D9894]" : "text-ink"}`}>
                {item.word}
              </Text>
              <Text className={`mt-1 text-[14px] ${item.locked ? "text-[#AAB3AF]" : "text-muted"}`}>
                {item.translation}
              </Text>
            </View>

            {!item.locked && index < 2 ? (
              <MaterialCommunityIcons name="check-circle" size={18} color="#067647" />
            ) : null}
          </Pressable>
        ))}
      </View>
    </FlowScreen>
  );
}
