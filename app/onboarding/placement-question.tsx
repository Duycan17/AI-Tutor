import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BrandMark } from "@/src/components/brand-mark";
import {
  ProgressRing,
  PrimaryAction,
  SurfaceCard,
} from "@/src/components/onboarding";

const options = [
  { id: "a", label: "goes" },
  { id: "b", label: "went" },
  { id: "c", label: "gone" },
  { id: "d", label: "going" },
];

export default function PlacementQuestionScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState("b");

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <View className="absolute inset-0 bg-canvas" />
      <View className="absolute bottom-64 left-[-140px] h-80 w-80 rounded-full bg-brand-700/20" />
      <View className="absolute bottom-[-120px] right-[-80px] h-96 w-96 rounded-full bg-brand-700/12" />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pb-6 pt-4"
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <BrandMark compact variant="minimal" />
          <Pressable
            onPress={() => router.replace("/onboarding/placement-start")}
            className="absolute right-0 top-0 h-12 w-12 items-center justify-center"
          >
            <MaterialCommunityIcons name="close" size={34} color="#44534B" />
          </Pressable>
        </View>

        <View className="mt-8 flex-row items-start justify-between">
          <View>
            <Text className="text-[14px] font-bold tracking-[2px] text-muted">
              PLACEMENT TEST
            </Text>
            <Text className="mt-2 text-[38px] font-extrabold tracking-[-1.4px] text-ink">
              Step 2 of 4
            </Text>
          </View>
          <ProgressRing value={50} size={64} />
        </View>

        <SurfaceCard className="mt-8 px-6 py-6" elevated>
          <MaterialCommunityIcons name="book-open-page-variant-outline" size={28} color="#4A5A55" />
          <Text className="mt-6 text-[24px] leading-8 text-ink">
            Choose the correct form:{"\n"}
            <Text className="italic text-brand-700">
              &quot;She ____ to the store yesterday.&quot;
            </Text>
          </Text>
        </SurfaceCard>

        <View className="mt-8 gap-3">
          {options.map((option, index) => {
            const isSelected = selected === option.id;
            const letter = String.fromCharCode(65 + index);

            return (
              <Pressable
                key={option.id}
                onPress={() => setSelected(option.id)}
                className={`min-h-[82px] flex-row items-center rounded-[22px] px-5 ${
                  isSelected ? "border-[3px] border-brand-700 bg-brand-100/20" : "bg-white"
                }`}
              >
                <View
                  className={`h-14 w-14 items-center justify-center rounded-[18px] ${
                    isSelected ? "bg-brand-700" : "bg-[#EEF3EF]"
                  }`}
                >
                  <Text className={`text-[22px] font-bold ${isSelected ? "text-white" : "text-muted"}`}>
                    {letter}
                  </Text>
                </View>
                <Text className="ml-5 flex-1 text-[24px] font-medium tracking-[-0.4px] text-ink">
                  {option.label}
                </Text>
                {isSelected ? (
                  <View className="h-10 w-10 items-center justify-center rounded-full bg-brand-700">
                    <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" />
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        <PrimaryAction
          label="Next Question"
          icon="arrow-right-thin"
          className="mt-6"
          onPress={() => router.push("/onboarding/result")}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
