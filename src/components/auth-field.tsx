import type { ComponentProps } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, TextInput, View } from "react-native";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

type AuthFieldProps = {
  label: string;
  placeholder: string;
  icon: IconName;
  trailingIcon?: IconName;
  secureTextEntry?: boolean;
  containerClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  iconColor?: string;
  placeholderTextColor?: string;
};

export function AuthField({
  label,
  placeholder,
  icon,
  trailingIcon,
  secureTextEntry,
  containerClassName,
  inputClassName,
  labelClassName,
  iconColor = "#7B877F",
  placeholderTextColor = "#AAB3AE",
}: AuthFieldProps) {
  return (
    <View className="gap-2.5">
      <Text className={`text-[13px] font-bold tracking-[2px] text-muted ${labelClassName ?? ""}`}>
        {label}
      </Text>
      <View
        className={`min-h-[60px] flex-row items-center gap-3 rounded-[20px] border border-brand-900/5 bg-white/90 px-4 ${
          containerClassName ?? ""
        }`}
      >
        <MaterialCommunityIcons name={icon} size={22} color={iconColor} />
        <TextInput
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          secureTextEntry={secureTextEntry}
          className={`flex-1 py-4 text-[16px] text-ink ${inputClassName ?? ""}`}
        />
        {trailingIcon ? (
          <MaterialCommunityIcons name={trailingIcon} size={22} color={iconColor} />
        ) : null}
      </View>
    </View>
  );
}
