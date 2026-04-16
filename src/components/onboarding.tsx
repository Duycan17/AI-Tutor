import type { ComponentProps, ReactNode } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

type IconName = ComponentProps<typeof MaterialCommunityIcons>["name"];

const heavyShadow = {
  shadowColor: "#064E3B",
  shadowOpacity: 0.12,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: 10 },
  elevation: 5,
} as const;

const softShadow = {
  shadowColor: "#064E3B",
  shadowOpacity: 0.06,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 6 },
  elevation: 3,
} as const;

export function OnboardingBackdrop({ muted = false }: { muted?: boolean }) {
  return (
    <>
      <View className="absolute inset-0 bg-canvas" />
      <View
        className={`absolute right-[-120px] top-14 h-80 w-80 rounded-full ${
          muted ? "bg-brand-100/30" : "bg-brand-100/55"
        }`}
      />
      <View
        className={`absolute left-[-150px] bottom-28 h-[340px] w-[340px] rounded-full ${
          muted ? "bg-brand-100/20" : "bg-brand-100/35"
        }`}
      />
      <View className="absolute left-1/2 top-44 h-40 w-40 -translate-x-20 rounded-full bg-white/35" />
    </>
  );
}

export function SurfaceCard({
  children,
  className = "",
  elevated = false,
}: {
  children: ReactNode;
  className?: string;
  elevated?: boolean;
}) {
  return (
    <View
      className={`rounded-[26px] border border-brand-900/5 bg-white/95 ${className}`}
      style={elevated ? heavyShadow : softShadow}
    >
      {children}
    </View>
  );
}

export function PrimaryAction({
  label,
  onPress,
  icon,
  className = "",
}: {
  label: string;
  onPress?: () => void;
  icon?: IconName;
  className?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`min-h-[62px] flex-row items-center justify-center gap-2 rounded-[24px] bg-brand-700 px-6 ${className}`}
      style={heavyShadow}
    >
      <Text className="text-[18px] font-extrabold text-white">{label}</Text>
      {icon ? <MaterialCommunityIcons name={icon} size={24} color="#FFFFFF" /> : null}
    </Pressable>
  );
}

export function SecondaryAction({
  label,
  onPress,
  className = "",
}: {
  label: string;
  onPress?: () => void;
  className?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`min-h-[58px] items-center justify-center rounded-[22px] border border-brand-900/10 bg-white px-6 ${className}`}
      style={softShadow}
    >
      <Text className="text-[17px] font-extrabold text-brand-700">{label}</Text>
    </Pressable>
  );
}

export function HeaderIconButton({
  icon,
  onPress,
}: {
  icon: IconName;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="h-12 w-12 items-center justify-center rounded-full bg-white/90"
      style={softShadow}
    >
      <MaterialCommunityIcons name={icon} size={26} color="#44534B" />
    </Pressable>
  );
}

export function ProgressDots({
  total,
  active,
}: {
  total: number;
  active: number;
}) {
  return (
    <View className="flex-row items-center gap-3">
      {Array.from({ length: total }, (_, index) => {
        const selected = index === active - 1;

        return (
          <View
            key={index}
            className={`h-2.5 rounded-full ${selected ? "w-12 bg-brand-700" : "w-7 bg-brand-900/10"}`}
          />
        );
      })}
    </View>
  );
}

export function IconBadge({
  icon,
  circular = false,
  className = "",
  iconSize = 26,
  iconColor = "#067647",
}: {
  icon: IconName;
  circular?: boolean;
  className?: string;
  iconSize?: number;
  iconColor?: string;
}) {
  return (
    <View
      className={`${circular ? "rounded-full" : "rounded-[20px]"} items-center justify-center bg-brand-100/70 ${className}`}
    >
      <MaterialCommunityIcons name={icon} size={iconSize} color={iconColor} />
    </View>
  );
}

export function ProgressRing({
  value,
  size = 72,
  label,
}: {
  value: number;
  size?: number;
  label?: string;
}) {
  return (
    <View
      className="items-center justify-center rounded-full border-[5px] border-brand-700 bg-white"
      style={{ width: size, height: size }}
    >
      <Text className="text-[15px] font-extrabold text-brand-700">{label ?? `${value}%`}</Text>
    </View>
  );
}

export function ChoicePill({
  label,
  active,
  onPress,
  className = "",
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  className?: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`min-h-[48px] items-center justify-center rounded-[20px] px-5 ${
        active ? "bg-brand-700" : "bg-white"
      } ${className}`}
    >
      <Text className={`text-[15px] font-bold ${active ? "text-white" : "text-ink"}`}>{label}</Text>
    </Pressable>
  );
}

export function ToggleSwitch({
  enabled,
  onPress,
}: {
  enabled: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`h-11 w-24 rounded-full p-1 ${enabled ? "bg-brand-700" : "bg-brand-900/10"}`}
    >
      <View
        className={`h-9 w-9 items-center justify-center rounded-full ${
          enabled ? "ml-auto bg-brand-100" : "bg-white"
        }`}
      >
        {enabled ? <MaterialCommunityIcons name="check" size={20} color="#067647" /> : null}
      </View>
    </Pressable>
  );
}
