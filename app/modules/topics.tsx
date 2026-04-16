import type { ComponentProps } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { topicCards } from "@/src/data/app-data";

function TopicBox({
  title,
  subtitle,
  icon,
  height,
  onPress,
}: {
  title: string;
  subtitle: string;
  icon: ComponentProps<typeof MaterialCommunityIcons>["name"];
  height: number;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="rounded-[28px] bg-[#EEF4F0] p-5"
      style={{ minHeight: height }}
    >
      <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#DFFAE7]">
        <MaterialCommunityIcons name={icon} size={26} color="#067647" />
      </View>
      <View className="mt-auto pt-12">
        <Text className="text-[15px] font-bold text-ink">{title}</Text>
        <Text className="mt-1 text-[13px] text-muted">{subtitle}</Text>
      </View>
    </Pressable>
  );
}

export default function VocabularyTopicsScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="modules"
      header={
        <FlowHeader
          title="Verdant Scholar"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
    >
      <View className="gap-3">
        <Text className="text-[12px] font-bold tracking-[2px] text-muted">CURATED MODULES</Text>
        <Text className="max-w-[240px] text-[28px] font-extrabold leading-[30px] tracking-[-1px] text-ink">
          Expand Your Lexicon
        </Text>
        <Text className="max-w-[300px] text-[14px] leading-6 text-muted">
          Deepen your understanding through context-rich vocabulary clusters.
        </Text>
      </View>

      <View className="mt-8 flex-row gap-4">
        <View className="flex-1">
          <TopicBox
            title={topicCards[0].title}
            subtitle={topicCards[0].subtitle}
            icon={topicCards[0].icon}
            height={212}
            onPress={() => router.push("/modules/topic-detail")}
          />
        </View>

        <View className="flex-1 gap-4">
          <TopicBox
            title={topicCards[1].title}
            subtitle={topicCards[1].subtitle}
            icon={topicCards[1].icon}
            height={98}
            onPress={() => router.push("/practice/quiz")}
          />
          <TopicBox
            title={topicCards[2].title}
            subtitle={topicCards[2].subtitle}
            icon={topicCards[2].icon}
            height={98}
            onPress={() => router.push("/practice/flashcards")}
          />
        </View>
      </View>

      <Pressable
        onPress={() => router.push("/modules/topic-detail")}
        className="mt-4 flex-row items-center gap-4 rounded-[28px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 10 },
          elevation: 4,
        }}
      >
        <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#DFFAE7]">
          <MaterialCommunityIcons name={topicCards[3].icon} size={26} color="#067647" />
        </View>
        <View className="flex-1">
          <Text className="text-[15px] font-bold text-ink">{topicCards[3].title}</Text>
          <Text className="mt-1 text-[13px] leading-5 text-muted">
            Master the art of conversation over meals.
          </Text>
        </View>
      </Pressable>

      <View className="mt-4 flex-row gap-4">
        <View className="flex-1">
          <TopicBox
            title={topicCards[4].title}
            subtitle={topicCards[4].subtitle}
            icon={topicCards[4].icon}
            height={116}
            onPress={() => router.push("/practice/quiz")}
          />
        </View>
        <View className="flex-1">
          <TopicBox
            title={topicCards[5].title}
            subtitle={topicCards[5].subtitle}
            icon={topicCards[5].icon}
            height={116}
            onPress={() => router.push("/ai/nuance")}
          />
        </View>
      </View>

      <View
        className="mt-6 overflow-hidden rounded-[28px] bg-[#19AA49] px-5 py-5"
        style={{
          shadowColor: "#067647",
          shadowOpacity: 0.18,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 14 },
          elevation: 8,
        }}
      >
        <View className="absolute right-3 top-0 h-20 w-20 rounded-full bg-[#2EE46B]/55" />
        <Text className="text-[11px] font-bold tracking-[3px] text-white/80">DAILY MILESTONE</Text>
        <Text className="mt-3 max-w-[220px] text-[18px] font-extrabold leading-7 text-white">
          You learned 42 new words this week!
        </Text>
        <Pressable
          onPress={() => router.push("/profile/share-achievements")}
          className="mt-5 self-start rounded-full bg-white px-6 py-3"
        >
          <Text className="text-[14px] font-bold text-brand-900">View Progress</Text>
        </Pressable>
      </View>
    </FlowScreen>
  );
}
