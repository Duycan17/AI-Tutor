import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { roleplayChat } from "@/src/data/app-data";

export default function RoleplayChatScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-canvas">
      <View className="border-b border-brand-900/5 bg-white/90 px-6 pb-4 pt-14">
        <View className="flex-row items-center justify-between">
          <Pressable onPress={() => router.back()}>
            <MaterialCommunityIcons name="close" size={24} color="#0E8D4B" />
          </Pressable>
          <Text className="text-[18px] font-semibold text-ink">{roleplayChat.title}</Text>
          <View className="flex-row items-center gap-2">
            <MaterialCommunityIcons name="timer-outline" size={18} color="#0E8D4B" />
            <Text className="text-[16px] font-bold text-[#0E8D4B]">{roleplayChat.timer}</Text>
            <View className="ml-2 h-10 w-10 items-center justify-center rounded-full bg-brand-900">
              <MaterialCommunityIcons name="account" size={18} color="#FFFFFF" />
            </View>
          </View>
        </View>
      </View>

      <View className="flex-1 px-6 pb-6 pt-6">
        <View className="rounded-[28px] bg-white/95 px-5 py-5">
          <View className="flex-row items-start justify-between">
            <View className="flex-row gap-4">
              <View className="h-14 w-14 items-center justify-center rounded-[18px] bg-[#10A63D]">
                <MaterialCommunityIcons name="silverware-fork-knife" size={24} color="#FFFFFF" />
              </View>
              <View>
                <Text className="text-[11px] font-bold tracking-[1.5px] text-[#1B8A4E]">
                  CURRENT SCENARIO
                </Text>
                <Text className="mt-1 text-[20px] font-extrabold leading-7 text-ink">
                  Ordering at a Parisian{"\n"}Cafe
                </Text>
              </View>
            </View>
            <View className="rounded-full bg-[#A9C5AF] px-4 py-2">
              <Text className="text-[12px] font-bold text-muted">Vwa-la</Text>
            </View>
          </View>
        </View>

        <Text className="mt-10 text-[10px] font-bold tracking-[1.5px] text-muted">
          {roleplayChat.assistantLabel}
        </Text>
        <View className="mt-3 self-start rounded-[26px] bg-white/95 px-5 py-5">
          <Text className="text-[15px] leading-8 text-ink">
            Bonjour ! Bienvenue au Petit Jardin.{"\n"}Vous desirez commander tout de{"\n"}suite ?
          </Text>
          <View className="mt-4 self-start rounded-full bg-[#DDEEE3] px-4 py-2">
            <Text className="text-[12px] font-medium text-muted">Petit Jardin (Little Garden)</Text>
          </View>
        </View>

        <Text className="mt-8 self-end text-[10px] font-bold tracking-[1.5px] text-[#1B8A4E]">
          {roleplayChat.userLabel}
        </Text>
        <View className="mt-3 self-end rounded-[26px] bg-[#10A63D] px-5 py-5">
          <Text className="text-[15px] leading-8 text-white">
            Oui, je voudrais un cafe au lait et un{"\n"}croissant, s&apos;il vous plait.
          </Text>
        </View>

        <Text className="mt-8 text-[10px] font-bold tracking-[1.5px] text-muted">
          {roleplayChat.assistantLabel}
        </Text>
        <View className="mt-3 self-start rounded-[22px] bg-white/95 px-5 py-4">
          <View className="flex-row items-center gap-2">
            <View className="h-2 w-2 rounded-full bg-[#84A391]" />
            <View className="h-2 w-2 rounded-full bg-[#84A391]" />
            <View className="h-2 w-2 rounded-full bg-[#84A391]" />
            <Text className="ml-2 text-[13px] italic text-muted">Typing...</Text>
          </View>
        </View>

        <View className="mt-8 flex-row gap-3">
          <View className="rounded-full bg-[#EEF4F0] px-4 py-3">
            <Text className="text-[13px] font-medium text-muted">&quot;C&apos;est tout, merci.&quot;</Text>
          </View>
          <View className="rounded-full bg-[#EEF4F0] px-4 py-3">
            <Text className="text-[13px] font-medium text-muted">&quot;Quel est le prix ?&quot;</Text>
          </View>
          <View className="rounded-full bg-[#DFFAE7] px-4 py-3">
            <Text className="text-[13px] font-bold text-[#1B8A4E]">Hint</Text>
          </View>
        </View>

        <View className="mt-auto flex-row items-center gap-4 rounded-[28px] bg-white/95 px-4 py-4">
          <View className="flex-1 flex-row items-center gap-3 rounded-full border border-[#EEF4F0] px-4 py-4">
            <Text className="text-[15px] text-[#C0C9C4]">Type your response...</Text>
            <MaterialCommunityIcons
              name="translate"
              size={18}
              color="#9AA8A1"
              style={{ marginLeft: "auto" }}
            />
          </View>
          <Pressable
            onPress={() => router.push("/ai/suggestions")}
            className="h-14 w-14 items-center justify-center rounded-full bg-[#10A63D]"
          >
            <MaterialCommunityIcons name="microphone" size={24} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
