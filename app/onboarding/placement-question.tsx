import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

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
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView className="flex-1 bg-canvas">
      <View className="absolute inset-0 bg-canvas" />
      <View className="absolute bottom-64 left-[-140px] h-80 w-80 rounded-full bg-brand-700/20" />
      <View className="absolute bottom-[-120px] right-[-80px] h-96 w-96 rounded-full bg-brand-700/12" />

      <ScrollView
        className="flex-1"
        contentContainerClassName="px-6 pt-4"
        contentContainerStyle={{ paddingBottom: insets.bottom + 18 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="max-w-[76%]">
            <BrandMark compact variant="minimal" />
          </View>
          <Pressable
            onPress={() => router.replace("/onboarding/placement-start")}
            className="absolute right-0 top-0 h-12 w-12 items-center justify-center rounded-full bg-white/75"
          >
            <MaterialCommunityIcons name="close" size={34} color="#44534B" />
          </Pressable>
        </View>

        <View className="mt-7 flex-row items-start justify-between">
          <View>
            <Text className="text-[13px] font-bold tracking-[2.2px] text-muted">
              PLACEMENT TEST
            </Text>
            <Text className="mt-2 text-[36px] font-extrabold tracking-[-1px] text-ink">
              Step 2 of 4
            </Text>
          </View>
          <ProgressRing value={50} size={72} />
        </View>

        <SurfaceCard className="mt-7 px-6 py-6" elevated>
          <View className="self-start rounded-full bg-brand-100/65 px-3 py-1">
            <Text className="text-[12px] font-bold tracking-[1.5px] text-muted">GRAMMAR</Text>
          </View>
          <MaterialCommunityIcons
            name="book-open-page-variant-outline"
            size={28}
            color="#4A5A55"
            style={{ marginTop: 14 }}
          />
          <Text className="mt-5 text-[22px] leading-[32px] text-ink">
            Choose the correct form:{"\n"}
            <Text className="italic text-brand-700">
              &quot;She ____ to the store yesterday.&quot;
            </Text>
          </Text>
        </SurfaceCard>

        <View className="mt-7 gap-3.5">
          {options.map((option, index) => {
            const isSelected = selected === option.id;
            const letter = String.fromCharCode(65 + index);

            return (
              <Pressable
                key={option.id}
                onPress={() => setSelected(option.id)}
                className={`min-h-[84px] flex-row items-center rounded-[24px] border px-5 ${
                  isSelected
                    ? "border-brand-700 bg-brand-100/20"
                    : "border-brand-900/5 bg-white"
                }`}
                style={{
                  shadowColor: "#064E3B",
                  shadowOpacity: isSelected ? 0.1 : 0.05,
                  shadowRadius: isSelected ? 14 : 8,
                  shadowOffset: { width: 0, height: isSelected ? 8 : 4 },
                  elevation: isSelected ? 4 : 2,
                }}
              >
                <View
                  className={`h-14 w-14 items-center justify-center rounded-[18px] ${
                    isSelected ? "bg-brand-700" : "bg-[#EEF3EF]"
                  }`}
                >
                  <Text className={`text-[21px] font-bold ${isSelected ? "text-white" : "text-muted"}`}>
                    {letter}
                  </Text>
                </View>
                <Text className="ml-5 flex-1 text-[22px] font-semibold tracking-[-0.2px] text-ink">
                  {option.label}
                </Text>
                {isSelected ? (
                  <View className="h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-brand-700">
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
