import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { flashcardDeck } from "@/src/data/app-data";

export default function FlashcardsScreen() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const current = flashcardDeck[index];

  const moveNext = () => {
    setIndex((prev) => (prev + 1) % flashcardDeck.length);
    setRevealed(false);
  };

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="Verdant Scholar"
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HeaderAvatar icon="account" />}
        />
      }
    >
      <View className="items-center">
        <View className="h-14 w-14 items-center justify-center rounded-full border-[4px] border-brand-700 bg-white">
          <Text className="text-[13px] font-bold text-brand-900">{revealed ? "12/15" : "12/40"}</Text>
        </View>
        <Text className="mt-4 text-[12px] font-bold tracking-[2px] text-muted">PRACTICE SESSION</Text>
      </View>

      <Pressable onPress={() => setRevealed((prev) => !prev)} className="mt-10">
        <View
          className="min-h-[430px] rounded-[30px] bg-white/95 px-6 py-6"
          style={{
            shadowColor: "#064E3B",
            shadowOpacity: 0.08,
            shadowRadius: 22,
            shadowOffset: { width: 0, height: 14 },
            elevation: 4,
          }}
        >
          {!revealed ? (
            <>
              <View className="self-end h-12 w-12 rounded-full bg-[#EEF4F0]" />
              <View className="mt-16 items-center">
                <View className="rounded-full bg-[#9CC0AF] px-4 py-2">
                  <Text className="text-[11px] font-bold tracking-[1px] text-brand-900">
                    {current.label} • {current.phonetic}
                  </Text>
                </View>
                <Text className="mt-10 text-center text-[32px] font-extrabold tracking-[-1px] text-ink">
                  {current.word}
                </Text>
                <View className="mt-8 h-16 w-16 items-center justify-center rounded-full bg-[#EEF4F0]">
                  <MaterialCommunityIcons name="volume-high" size={28} color="#067647" />
                </View>
                <Text className="mt-12 text-[14px] font-medium text-[#A4AEAA]">
                  Tap to see meaning
                </Text>
                <MaterialCommunityIcons
                  name="gesture-tap"
                  size={28}
                  color="#C9D0CD"
                  style={{ marginTop: 6 }}
                />
              </View>
            </>
          ) : (
            <>
              <View className="flex-row items-center justify-between">
                <View className="flex-row gap-2">
                  <View className="rounded-full bg-[#E8EEEA] px-3 py-2">
                    <Text className="text-[11px] font-bold text-muted">ADJECTIVE</Text>
                  </View>
                  <View className="rounded-full bg-[#E8EEEA] px-3 py-2">
                    <Text className="text-[11px] font-bold text-muted">B2 LEVEL</Text>
                  </View>
                </View>
                <MaterialCommunityIcons name="book-open-page-variant-outline" size={28} color="#D8DEDA" />
              </View>

              <Text className="mt-5 text-[30px] font-extrabold tracking-[-1px] text-brand-700">
                {current.word}
              </Text>
              <View className="mt-2 flex-row items-center gap-2">
                <MaterialCommunityIcons name="volume-low" size={16} color="#4A5A55" />
                <Text className="text-[14px] font-medium text-muted">{current.phonetic}</Text>
              </View>

              <View className="mt-8">
                <Text className="text-[12px] font-bold tracking-[2px] text-muted">DEFINITION</Text>
                <Text className="mt-3 text-[18px] font-medium leading-8 text-ink">{current.definition}</Text>
              </View>
            </>
          )}
        </View>
      </Pressable>

      {revealed ? (
        <>
          <View className="mt-4 rounded-[28px] bg-[#EEF4F0] px-5 py-5">
            <View className="flex-row items-center gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-[14px] bg-[#62F58A]">
                <MaterialCommunityIcons name="message-outline" size={20} color="#065F46" />
              </View>
              <Text className="text-[12px] font-bold tracking-[2px] text-muted">EXAMPLE USAGE</Text>
            </View>
            <Text className="mt-4 border-l-[3px] border-[#18BF53] pl-4 text-[16px] italic leading-8 text-ink">
              &quot;{current.example}&quot;
            </Text>
          </View>

          <View className="mt-4 flex-row flex-wrap gap-3">
            {current.tags.map((tag) => (
              <View key={tag} className="rounded-full bg-[#E4EBE7] px-4 py-2">
                <Text className="text-[12px] font-medium text-muted">{tag}</Text>
              </View>
            ))}
          </View>

          <View className="mt-6 flex-row gap-4">
            <Pressable
              onPress={moveNext}
              className="flex-1 flex-row items-center justify-center gap-2 rounded-[16px] bg-[#DDE4E0] py-4"
            >
              <MaterialCommunityIcons name="reload" size={20} color="#3E4D48" />
              <Text className="text-[16px] font-bold text-[#2F3A36]">Repeat</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push("/modules/word-saved")}
              className="flex-1 flex-row items-center justify-center gap-2 rounded-[16px] bg-[#0AA33B] py-4"
              style={{
                shadowColor: "#067647",
                shadowOpacity: 0.2,
                shadowRadius: 18,
                shadowOffset: { width: 0, height: 10 },
                elevation: 6,
              }}
            >
              <MaterialCommunityIcons name="check-all" size={20} color="#FFFFFF" />
              <Text className="text-[16px] font-bold text-white">I know this</Text>
            </Pressable>
          </View>
        </>
      ) : null}
    </FlowScreen>
  );
}
