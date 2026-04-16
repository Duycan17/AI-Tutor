import type { ComponentProps } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

type AppTabIconProps = {
  focused: boolean;
  label: string;
  iconName: IconName;
};

export function AppTabIcon({ focused, label, iconName }: AppTabIconProps) {
  return (
    <View className="min-w-[68px] items-center justify-center gap-1 px-1">
      <MaterialCommunityIcons
        name={iconName}
        size={24}
        color={focused ? "#064E3B" : "#9BBAB1"}
      />
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        className={`text-[10px] font-semibold leading-3 ${focused ? "text-brand-900" : "text-[#9BBAB1]"}`}
        style={{ maxWidth: 72 }}
      >
        {label}
      </Text>
    </View>
  );
}
