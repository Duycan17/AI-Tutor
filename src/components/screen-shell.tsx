import type { PropsWithChildren, ReactNode } from "react";

import { ScrollView, View } from "react-native";

type ScreenShellProps = PropsWithChildren<{
  header?: ReactNode;
  contentClassName?: string;
}>

export function ScreenShell({
  children,
  header,
  contentClassName = "",
}: ScreenShellProps) {
  return (
    <View className="flex-1 bg-canvas">
      <View className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-brand-100/40" />
      <View className="absolute -right-24 top-56 h-80 w-80 rounded-full bg-brand-100/25" />
      <View className="absolute bottom-28 left-10 h-52 w-52 rounded-full bg-white/60" />

      {header}

      <ScrollView
        className="flex-1"
        contentContainerClassName={`px-6 pb-36 pt-6 ${contentClassName}`}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </View>
  );
}
