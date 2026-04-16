import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { speakingSummary } from "@/src/data/app-data";

export default function SpeakingSummaryScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-canvas px-6 pb-10 pt-6">
      <View className="flex-1 rounded-[34px] border border-brand-900/5 bg-[#F6F8F6] px-5 py-5">
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => router.back()}
            className="h-12 w-12 items-center justify-center rounded-full bg-[#EEF2EF]"
          >
            <MaterialCommunityIcons name="close" size={22} color="#1F2A25" />
          </Pressable>
          <Text className="text-[18px] font-bold text-ink">{speakingSummary.title}</Text>
          <Pressable className="h-12 w-12 items-center justify-center rounded-full bg-[#EEF2EF]">
            <MaterialCommunityIcons name="share-variant-outline" size={22} color="#1F2A25" />
          </Pressable>
        </View>

        <View className="mt-8 flex-row gap-3">
          {speakingSummary.stats.map((stat) => (
            <View key={stat.id} className="flex-1 rounded-[18px] bg-[#EEF4F0] px-3 py-4">
              <Text className="text-center text-[32px] font-bold tracking-[-1px] text-ink">
                {stat.value}
              </Text>
              <Text className="mt-1 text-center text-[14px] font-medium tracking-[1px] text-muted">
                {stat.label}
              </Text>
            </View>
          ))}
        </View>

        <View
          className="mt-8 flex-1 rounded-[28px] bg-white/95 px-5 py-5"
          style={{
            shadowColor: "#064E3B",
            shadowOpacity: 0.06,
            shadowRadius: 16,
            shadowOffset: { width: 0, height: 10 },
            elevation: 3,
          }}
        >
          <Text className="text-[14px] font-semibold tracking-[1px] text-muted">ACCURACY TREND</Text>
          <View className="mt-3 flex-row items-start gap-4">
            <Text className="text-[48px] font-bold tracking-[-1px] text-ink">
              {speakingSummary.trendValue}
            </Text>
            <View className="pt-3">
              <Text className="text-[14px] font-bold text-[#0E8D4B]">{speakingSummary.trendLabel}</Text>
              <Text className="mt-1 text-[14px] font-bold text-[#18BF53]">{speakingSummary.trendDelta}</Text>
            </View>
          </View>

          <View className="mt-8 h-[320px] justify-end">
            <View className="absolute inset-0 items-center justify-center">
              <View className="h-[220px] w-full">
                <View className="absolute bottom-0 left-0 h-[110px] w-6 rounded-full bg-transparent" />
              </View>
            </View>
            <View className="mx-4 h-[180px] flex-row items-end justify-between">
              {[36, 128, 102, 88, 62, 120, 46, 72, 110, 118, 34, 22, 150, 80, 62, 30, 124].map(
                (height, index) => (
                  <View
                    key={index}
                    className="w-[8px] rounded-full bg-transparent"
                    style={{
                      height,
                      borderTopWidth: 4,
                      borderColor: "#0E8D4B",
                      borderRadius: 999,
                    }}
                  />
                ),
              )}
            </View>
            <View className="mt-6 flex-row justify-between px-4">
              <Text className="text-[12px] font-bold tracking-[1.5px] text-muted">START</Text>
              <Text className="text-[12px] font-bold tracking-[1.5px] text-muted">MID</Text>
              <Text className="text-[12px] font-bold tracking-[1.5px] text-muted">END</Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/(tabs)/practice")}
          className="mt-8 rounded-[18px] bg-[#10A63D] py-5"
        >
          <Text className="text-center text-[18px] font-bold text-white">Continue</Text>
        </Pressable>
      </View>
    </View>
  );
}
