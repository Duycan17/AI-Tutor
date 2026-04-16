import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { BlurView } from "expo-blur";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type HeaderMode = "menu" | "close" | "back";

type AppHeaderProps = {
  title: string;
  mode?: HeaderMode;
  avatarLabel?: string;
};

export function AppHeader({
  title,
  mode = "menu",
  avatarLabel = "JT",
}: AppHeaderProps) {
  const router = useRouter();
  const iconName = mode === "close" ? "x" : mode === "back" ? "arrow-left" : "menu";
  const canNavigateBack = mode !== "menu";

  return (
    <BlurView intensity={42} tint="light" className="border-b border-brand-900/5 bg-white/80">
      <SafeAreaView edges={["top"]}>
        <View className="flex-row items-center justify-between px-6 pb-4 pt-3">
          <Pressable
            onPress={() => {
              if (canNavigateBack) {
                router.back();
              }
            }}
            disabled={!canNavigateBack}
            className="h-10 w-10 items-center justify-center rounded-full bg-brand-50"
          >
            <Feather name={iconName} size={24} color="#065F46" />
          </Pressable>

          <Text className="text-[24px] font-extrabold tracking-[-1px] text-brand-900">
            {title}
          </Text>

          <View className="h-14 w-14 items-center justify-center rounded-full border-4 border-brand-100 bg-brand-900">
            <Text className="text-base font-bold text-white">{avatarLabel}</Text>
          </View>
        </View>
      </SafeAreaView>
    </BlurView>
  );
}
