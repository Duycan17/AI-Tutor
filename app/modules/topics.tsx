import { useRouter } from "expo-router";
import { Text, View } from "react-native";

import { AppHeader } from "@/src/components/app-header";
import { GradientFeatureCard, TopicTile } from "@/src/components/cards";
import { ScreenShell } from "@/src/components/screen-shell";
import { topicCards } from "@/src/data/app-data";

export default function VocabularyTopicsScreen() {
  const router = useRouter();

  return (
    <ScreenShell header={<AppHeader title="Verdant Scholar" avatarLabel="VS" />}>
      <View className="gap-5">
        <Text className="text-sm font-medium tracking-[3px] text-muted">CURATED MODULES</Text>
        <Text className="max-w-[280px] text-[54px] font-extrabold leading-[54px] tracking-[-2px] text-ink">
          Expand Your Lexicon
        </Text>
        <Text className="max-w-[320px] text-[20px] leading-9 text-muted">
          Deepen your understanding through context-rich vocabulary clusters.
        </Text>
      </View>

      <View className="mt-10 gap-4">
        <View className="flex-row gap-4">
          <View className="flex-1">
            <TopicTile
              {...topicCards[0]}
              large
              onPress={() => router.push("/modules/word-detail")}
            />
          </View>

          <View className="flex-1 gap-4">
            <TopicTile
              {...topicCards[1]}
              compact
              onPress={() => router.push("/practice/quiz")}
            />
            <TopicTile
              {...topicCards[2]}
              compact
              onPress={() => router.push("/practice/flashcards")}
            />
          </View>
        </View>

        <TopicTile
          {...topicCards[3]}
          onPress={() => router.push("/modules/word-detail")}
        />

        <View className="flex-row gap-4">
          <View className="flex-1">
            <TopicTile
              {...topicCards[4]}
              compact
              onPress={() => router.push("/practice/quiz")}
            />
          </View>
          <View className="flex-1">
            <TopicTile
              {...topicCards[5]}
              compact
              onPress={() => router.push("/ai/examples")}
            />
          </View>
        </View>
      </View>

      <View className="mt-8">
        <GradientFeatureCard
          eyebrow="DAILY MILESTONE"
          title="You learned 42 new words this week!"
          description="Keep your momentum going with one more focused review block."
          buttonLabel="View Progress"
          onPress={() => router.push("/profile")}
        />
      </View>
    </ScreenShell>
  );
}
