import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { FlowHeader, FlowScreen } from "@/src/components/flow-chrome";
import { grammarModules } from "@/src/data/app-data";

function HelpIcon() {
  return (
    <View className="h-9 w-9 items-center justify-center rounded-full bg-brand-100/60">
      <MaterialCommunityIcons name="help-circle-outline" size={22} color="#0D8A57" />
    </View>
  );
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
        <Text className="text-[30px] font-extrabold tracking-[-1px] text-ink">
          Grammar Modules
        </Text>
        <Text className="max-w-[300px] text-[14px] leading-6 text-muted">
          Build core accuracy with short focused lessons.
        </Text>
      </View>

      <Pressable
        onPress={() => router.push(grammarModules[2].route)}
        className="mt-5 overflow-hidden rounded-[30px] border border-brand-900/5 bg-white/95 px-5 py-5"
        style={{
          shadowColor: "#064E3B",
          shadowOpacity: 0.09,
          shadowRadius: 20,
          shadowOffset: { width: 0, height: 12 },
          elevation: 5,
        }}
      >
        <View className="absolute -right-6 -top-5 h-28 w-28 rounded-full bg-brand-100/55" />
        <View className="flex-row items-start justify-between">
          <View className="h-11 w-11 items-center justify-center rounded-full bg-[#DFFAE7]">
            <MaterialCommunityIcons name={grammarModules[2].icon} size={19} color="#067647" />
          </View>
          <View className="rounded-full bg-[#EAF4EF] px-3 py-1.5">
            <Text className="text-[11px] font-bold tracking-[1.5px] text-[#4D7E67]">FEATURED</Text>
          </View>
        </View>
        <View className="mt-10">
          <Text className="text-[30px] font-extrabold tracking-[-0.8px] text-ink">{grammarModules[2].title}</Text>
          <Text className="mt-1 text-[15px] text-muted">{grammarModules[2].subtitle}</Text>
        </View>
        <View className="mt-4 flex-row items-center gap-2">
          <View className="rounded-full bg-[#EAF6EE] px-3 py-1">
            <Text className="text-[10px] font-bold tracking-[1.2px] text-[#4A8E60]">12 LESSONS</Text>
          </View>
          <View className="rounded-full bg-[#EAF6EE] px-3 py-1">
            <Text className="text-[10px] font-bold tracking-[1.2px] text-[#4A8E60]">6 MIN AVG</Text>
          </View>
        </View>
        <View className="mt-5">
          <View className="h-2 w-full overflow-hidden rounded-full bg-[#E5EEE9]">
            <View className="h-2 w-[58%] rounded-full bg-brand-700" />
          </View>
          <Text className="mt-2 text-[12px] font-semibold tracking-[1px] text-muted">58% completed</Text>
        </View>
      </Pressable>

      <View className="mt-4 flex-row gap-4">
        <Pressable
          onPress={() => router.push(grammarModules[0].route)}
          className="flex-1 rounded-[30px] border border-brand-900/5 bg-white/85 px-5 py-5"
        >
          <View className="flex-row items-start justify-between">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DFFAE7]">
              <MaterialCommunityIcons name={grammarModules[0].icon} size={18} color="#067647" />
            </View>
            <View className="h-2.5 w-2.5 rounded-full bg-[#19AA49]" />
          </View>
          <View className="mt-6">
            <Text className="text-[18px] font-bold text-ink">{grammarModules[0].title}</Text>
            <Text className="mt-1 text-[12px] text-muted">Articles in context</Text>
            <View className="mt-2 flex-row gap-2">
              <View className="rounded-full bg-[#EAF6EE] px-3 py-1">
                <Text className="text-[10px] font-bold text-[#4A8E60]">A/AN</Text>
              </View>
              <View className="rounded-full bg-[#EAF6EE] px-3 py-1">
                <Text className="text-[10px] font-bold text-[#4A8E60]">THE</Text>
              </View>
            </View>
            <View className="mt-4">
              <View className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5EEE9]">
                <View className="h-1.5 w-[36%] rounded-full bg-brand-700" />
              </View>
              <Text className="mt-1 text-[10px] font-semibold tracking-[1px] text-muted">36% done</Text>
            </View>
          </View>
        </Pressable>

        <Pressable
          onPress={() => router.push(grammarModules[1].route)}
          className="flex-1 rounded-[30px] border border-brand-900/5 bg-white/85 px-5 py-5"
        >
          <View className="flex-row items-start justify-between">
            <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DFFAE7]">
              <MaterialCommunityIcons name={grammarModules[1].icon} size={18} color="#067647" />
            </View>
            <View className="rounded-full bg-[#EEF5F1] px-2.5 py-1">
              <Text className="text-[10px] font-bold tracking-[1px] text-[#6D847A]">A2-B1</Text>
            </View>
          </View>
          <View className="mt-6">
            <Text className="text-[18px] font-bold text-ink">{grammarModules[1].title}</Text>
            <Text className="mt-1 text-[12px] leading-4 text-muted">{grammarModules[1].subtitle}</Text>
            <View className="mt-3 flex-row gap-2">
              <View className="rounded-full bg-[#EAF6EE] px-2.5 py-1">
                <Text className="text-[10px] font-bold text-[#4A8E60]">IN</Text>
              </View>
              <View className="rounded-full bg-[#EAF6EE] px-2.5 py-1">
                <Text className="text-[10px] font-bold text-[#4A8E60]">ON</Text>
              </View>
              <View className="rounded-full bg-[#EAF6EE] px-2.5 py-1">
                <Text className="text-[10px] font-bold text-[#4A8E60]">AT</Text>
              </View>
            </View>
          </View>
        </Pressable>
      </View>

      <Pressable
        onPress={() => router.push("/practice/lesson-reader")}
        className="mt-6 flex-row items-center rounded-[24px] border border-[#19AA49]/80 bg-[#EDF8F1] px-4 py-4"
      >
        <View className="h-10 w-10 items-center justify-center rounded-full bg-[#0F8E4A]">
          <MaterialCommunityIcons name="creation-outline" size={18} color="#FFFFFF" />
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-[12px] font-bold tracking-[2px] text-[#2F8A56]">SMART TIP</Text>
          <Text className="text-[20px] font-extrabold tracking-[-0.3px] text-ink">Review Past Continuous</Text>
          <Text className="mt-0.5 text-[12px] text-muted">2-minute recap before your next lesson</Text>
        </View>
        <View className="h-8 w-8 items-center justify-center rounded-full bg-white/80">
          <MaterialCommunityIcons name="chevron-right" size={18} color="#8FA39A" />
        </View>
      </Pressable>
    </FlowScreen>
  );
}
