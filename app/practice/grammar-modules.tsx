import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { grammarModules } from "@/src/data/app-data";

function HelpIcon() {
  return <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />;
}

export default function GrammarModulesScreen() {
  const router = useRouter();

  return (
    <FlowScreen
      activeTab="modules"
      header={
        <FlowHeader
          title="Grammar Mastery"
          titleCentered
          leftIcon="close"
          onLeftPress={() => router.back()}
          rightAccessory={<HelpIcon />}
        />
      }
    >
      <View className="gap-2">
        <Text className="text-[12px] font-bold tracking-[3px] text-muted">CURRICULUM</Text>
        <Text className="text-[28px] font-extrabold tracking-[-1px] text-ink">
          Grammar Modules
        </Text>
      </View>

      <Pressable
        onPress={() => router.push(grammarModules[2].route)}
        className="mt-6 rounded-[30px] bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.08,
          shadowRadius: 18,
          shadowOffset: { width: 0, height: 12 },
          elevation: 4,
        }}
      >
        <View className="flex-row items-start justify-between">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DFFAE7]">
            <MaterialCommunityIcons name={grammarModules[2].icon} size={18} color="#067647" />
          </View>
          <View className="h-16 w-16 rounded-full bg-[#F1F6F3]" />
        </View>
        <View className="mt-12">
          <Text className="text-[17px] font-bold text-ink">{grammarModules[2].title}</Text>
          <Text className="mt-1 text-[14px] text-muted">{grammarModules[2].subtitle}</Text>
        </View>
      </Pressable>

      <View className="mt-4 flex-row gap-4">
        <Pressable
          onPress={() => router.push(grammarModules[0].route)}
          className="flex-1 rounded-[30px] bg-[#EEF4F0] px-5 py-5"
        >
          <View className="flex-row items-start justify-between">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DFFAE7]">
              <MaterialCommunityIcons name={grammarModules[0].icon} size={18} color="#067647" />
            </View>
            <View className="h-2 w-2 rounded-full bg-[#19AA49]" />
          </View>
          <View className="mt-20">
            <Text className="text-[17px] font-bold text-ink">{grammarModules[0].title}</Text>
            <View className="mt-2 flex-row gap-2">
              <View className="rounded-full bg-[#DFFAE7] px-3 py-1">
                <Text className="text-[10px] font-bold text-[#4A8E60]">A/AN</Text>
              </View>
              <View className="rounded-full bg-[#DFFAE7] px-3 py-1">
                <Text className="text-[10px] font-bold text-[#4A8E60]">THE</Text>
              </View>
            </View>
          </View>
        </Pressable>

        <Pressable
          onPress={() => router.push(grammarModules[1].route)}
          className="flex-1 rounded-[30px] bg-[#EEF4F0] px-5 py-5"
        >
          <View className="flex-row items-start justify-between">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DFFAE7]">
              <MaterialCommunityIcons name={grammarModules[1].icon} size={18} color="#067647" />
            </View>
            <MaterialCommunityIcons name="dots-horizontal" size={18} color="#CFD7D3" />
          </View>
          <View className="mt-20">
            <Text className="text-[17px] font-bold text-ink">{grammarModules[1].title}</Text>
            <Text className="mt-1 text-[11px] leading-4 text-muted">{grammarModules[1].subtitle}</Text>
          </View>
        </Pressable>
      </View>

      <Pressable
        onPress={() => router.push("/practice/lesson-reader")}
        className="mt-6 flex-row items-center rounded-[24px] border border-[#19AA49] bg-[#EEF8F2] px-4 py-4"
      >
        <View className="h-10 w-10 items-center justify-center rounded-full bg-[#0F8E4A]">
          <MaterialCommunityIcons name="creation-outline" size={18} color="#FFFFFF" />
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-[12px] font-bold tracking-[2px] text-[#2F8A56]">SMART TIP</Text>
          <Text className="text-[14px] font-semibold text-ink">Review Past Continuous</Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={20} color="#9BA8A2" />
      </Pressable>
    </FlowScreen>
  );
}
