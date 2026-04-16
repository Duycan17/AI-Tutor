import type { ReactNode } from "react";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function SoftCard({ children, className = "" }: CardProps) {
  return (
    <View
      className={`rounded-[32px] border border-brand-900/5 bg-white/90 p-6 ${className}`}
      style={{
        shadowColor: "#064E3B",
        shadowOpacity: 0.08,
        shadowRadius: 20,
        shadowOffset: { width: 0, height: 12 },
        elevation: 4,
      }}
    >
      {children}
    </View>
  );
}

type ButtonProps = {
  label: string;
  onPress?: () => void;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function PillButton({
  label,
  onPress,
  icon,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <Pressable
      onPress={onPress}
      className={`min-h-14 flex-row items-center justify-center gap-3 rounded-full px-6 ${
        isPrimary ? "bg-brand-700" : "border border-brand-900/10 bg-white/90"
      } ${className}`}
    >
      {icon}
      <Text className={`text-lg font-bold ${isPrimary ? "text-white" : "text-brand-900"}`}>
        {label}
      </Text>
    </Pressable>
  );
}

type TopicTileProps = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  large?: boolean;
  compact?: boolean;
  onPress?: () => void;
};

export function TopicTile({
  title,
  subtitle,
  icon,
  large = false,
  compact = false,
  onPress,
}: TopicTileProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-[32px] bg-[#EEF5F1] ${compact ? "p-5" : "p-6"} ${
        large ? "min-h-[280px]" : compact ? "min-h-[184px]" : "min-h-[200px]"
      }`}
    >
      <View
        className={`mb-8 items-center justify-center rounded-[22px] bg-brand-100 ${
          compact ? "h-16 w-16" : "h-[72px] w-[72px]"
        }`}
      >
        <MaterialCommunityIcons name={icon} size={compact ? 30 : 34} color="#067647" />
      </View>
      <View className="mt-auto gap-2">
        <Text numberOfLines={2} className={`font-extrabold text-ink ${compact ? "text-[20px] leading-6" : "text-[22px] leading-7"}`}>
          {title}
        </Text>
        <Text numberOfLines={3} className={`${compact ? "text-[15px] leading-5" : "text-base leading-6"} text-muted`}>
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}

type StatCardProps = {
  label: string;
  value: string;
  trailing?: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
};

export function StatCard({ label, value, trailing, icon }: StatCardProps) {
  return (
    <SoftCard className="flex-1 bg-[#F9FCFA]">
      <View className="mb-8 flex-row items-start justify-between">
        <Text className="text-sm font-bold tracking-[2px] text-muted">{label}</Text>
        <MaterialCommunityIcons name={icon} size={32} color="#D8DDD9" />
      </View>

      <View className="flex-row items-end gap-2">
        <Text className="text-[34px] font-extrabold text-brand-700">{value}</Text>
        {trailing ? <Text className="pb-1 text-base text-muted">{trailing}</Text> : null}
      </View>
    </SoftCard>
  );
}

type GradientFeatureCardProps = {
  eyebrow?: string;
  title: string;
  description: string;
  buttonLabel: string;
  onPress?: () => void;
};

export function GradientFeatureCard({
  eyebrow,
  title,
  description,
  buttonLabel,
  onPress,
}: GradientFeatureCardProps) {
  return (
    <LinearGradient
      colors={["#08833E", "#23C85E"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="overflow-hidden rounded-[36px] p-6"
      style={{
        shadowColor: "#064E3B",
        shadowOpacity: 0.12,
        shadowRadius: 24,
        shadowOffset: { width: 0, height: 16 },
        elevation: 6,
      }}
    >
      {eyebrow ? (
        <View className="mb-6 self-start rounded-full bg-white/20 px-5 py-3">
          <Text className="text-xs font-bold tracking-[3px] text-white">{eyebrow}</Text>
        </View>
      ) : null}

      <Text className="max-w-[240px] text-[26px] font-extrabold leading-9 text-white">
        {title}
      </Text>
      <Text className="mt-4 max-w-[260px] text-xl leading-8 text-white/85">{description}</Text>

      <PillButton
        label={buttonLabel}
        onPress={onPress}
        variant="secondary"
        className="mt-8 bg-white"
      />
    </LinearGradient>
  );
}

type ActionRowCardProps = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  badge?: string;
  featured?: boolean;
  onPress?: () => void;
};

export function ActionRowCard({
  title,
  subtitle,
  icon,
  badge,
  featured = false,
  onPress,
}: ActionRowCardProps) {
  const content = (
    <>
      <View className="h-20 w-20 items-center justify-center rounded-[26px] bg-brand-100/90">
        <MaterialCommunityIcons
          name={icon}
          size={38}
          color={featured ? "#FFFFFF" : "#245244"}
        />
      </View>

      <View className="flex-1 gap-1">
        <Text className={`text-[22px] font-extrabold ${featured ? "text-white" : "text-ink"}`}>
          {title}
        </Text>
        <Text className={`text-lg ${featured ? "text-white/80" : "text-muted"}`}>{subtitle}</Text>
      </View>

      {badge ? (
        <View className="rounded-full bg-white/15 px-4 py-3">
          <Text className="text-xs font-bold tracking-[2px] text-white">{badge}</Text>
        </View>
      ) : null}
    </>
  );

  if (featured) {
    return (
      <Pressable onPress={onPress}>
        <LinearGradient
          colors={["#08833E", "#23C85E"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="flex-row items-center gap-5 rounded-[36px] p-6"
          style={{
            shadowColor: "#064E3B",
            shadowOpacity: 0.12,
            shadowRadius: 24,
            shadowOffset: { width: 0, height: 16 },
            elevation: 6,
          }}
        >
          {content}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress}>
      <SoftCard className="flex-row items-center gap-5">{content}</SoftCard>
    </Pressable>
  );
}
