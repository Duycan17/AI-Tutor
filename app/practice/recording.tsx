import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { speakingRecording } from "@/src/data/app-data";

export default function RecordingScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="practice"
      header={
        <FlowHeader
          title="Speak"
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
        />
      }
      contentClassName="items-center"
    >
      <Text className="mt-6 text-[14px] font-medium tracking-[1px] text-muted">
        {speakingRecording.eyebrow}
      </Text>
      <Text className="mt-3 text-center text-[30px] font-extrabold tracking-[-1px] text-ink">
        {speakingRecording.phrase}
      </Text>
      <View className="mt-4 rounded-full bg-[#A9C5AF] px-4 py-2">
        <Text className="text-[12px] font-semibold text-muted">{speakingRecording.phonetic}</Text>
      </View>

      <View className="mt-10 flex-row items-end gap-[8px]">
        {[40, 68, 92, 60, 110, 76, 100, 64, 88, 56, 72, 58].map((height, index) => (
          <View
            key={index}
            className={`w-[4px] rounded-full ${index % 3 === 1 ? "bg-[#18BF53]" : "bg-[#0E8D4B]"}`}
            style={{ height }}
          />
        ))}
      </View>

      <Text className="mt-6 text-[18px] font-semibold text-[#0E8D4B]">{speakingRecording.timer}</Text>

      <Pressable
        onPress={() => router.push("/practice/pronunciation-score")}
        className="mt-40 h-24 w-24 items-center justify-center rounded-full bg-[#10A63D]"
        style={{
          shadowColor: "#0E8D4B",
          shadowOpacity: 0.24,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 10 },
          elevation: 8,
        }}
      >
        <MaterialCommunityIcons name="stop" size={28} color="#FFFFFF" />
      </Pressable>

      <Text className="mt-8 text-[18px] font-bold text-ink">Tap to Stop</Text>
      <Text className="mt-2 text-[14px] text-muted">{speakingRecording.status}</Text>
    </FlowScreen>
  );
}
