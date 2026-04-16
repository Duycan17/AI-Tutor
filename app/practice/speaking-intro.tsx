import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen, HeaderAvatar } from "@/src/components/flow-chrome";
import { speakingIntro } from "@/src/data/app-data";

export default function SpeakingIntroScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="EnglishFlow"
          leftIcon="menu"
          rightAccessory={<HeaderAvatar icon="account" subtle />}
        />
      }
      contentClassName="items-center"
    >
      <View className="mt-6 h-[220px] w-[220px] items-center justify-center overflow-hidden rounded-[34px] bg-[#1E2124]">
        <View className="absolute inset-0 rounded-[34px] bg-[#7AFF99]/15" />
        <View className="absolute h-40 w-24 rounded-full bg-[#FFD5B5]" style={{ top: 44 }} />
        <View className="absolute h-28 w-20 rounded-full bg-[#603F2A]" style={{ top: 28, left: 76 }} />
        <View className="absolute h-28 w-40 rounded-[26px] bg-[#24323B]" style={{ top: 110, left: 40 }} />
        <View className="absolute h-20 w-16 rounded-[12px] bg-[#203746]" style={{ top: 90, right: 26 }} />
        <View className="absolute h-14 w-6 rounded-full bg-[#B83E29]" style={{ top: 110, left: 112 }} />
      </View>

      <Text className="mt-10 text-center text-[36px] font-extrabold leading-[44px] tracking-[-1px] text-ink">
        Find Your <Text className="text-[#0E8D4B]">Voice.</Text>
      </Text>
      <Text className="mt-4 max-w-[300px] text-center text-[16px] leading-8 text-muted">
        {speakingIntro.subtitle}
      </Text>

      <View
        className="mt-10 w-full rounded-[30px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-center gap-4">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-[#E8EFEB]">
            <MaterialCommunityIcons name="microphone-outline" size={20} color="#60716A" />
          </View>
          <View>
            <Text className="text-[12px] font-bold tracking-[2px] text-muted">GOAL</Text>
            <Text className="text-[16px] font-semibold text-ink">{speakingIntro.goal}</Text>
          </View>
        </View>

        <Pressable
          onPress={() => router.push("/practice/recording")}
          className="mt-6 flex-row items-center justify-center gap-2 rounded-[16px] bg-[#10A63D] py-5"
        >
          <Text className="text-[16px] font-bold text-white">Start Speaking</Text>
          <MaterialCommunityIcons name="play" size={18} color="#FFFFFF" />
        </Pressable>

        <Text className="mt-5 text-center text-[11px] font-medium text-[#C0C9C4]">
          NO HEADPHONES REQUIRED
        </Text>
      </View>
    </FlowScreen>
  );
}
