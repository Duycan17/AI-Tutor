import { Pressable, TouchableOpacity } from "react-native";

let isInstalled = false;

export function installGlobalPressFeedback() {
  if (isInstalled) {
    return;
  }

  isInstalled = true;

  const pressableDefaultProps = (Pressable as any).defaultProps ?? {};
  (Pressable as any).defaultProps = {
    ...pressableDefaultProps,
    android_ripple: pressableDefaultProps.android_ripple ?? {
      color: "rgba(15, 23, 42, 0.08)",
    },
    style:
      pressableDefaultProps.style ??
      (({ pressed }: { pressed: boolean }) => [
        pressed && {
          opacity: 0.92,
          transform: [{ scale: 0.985 }],
        },
      ]),
  };

  const touchableOpacityDefaultProps = (TouchableOpacity as any).defaultProps ?? {};
  (TouchableOpacity as any).defaultProps = {
    ...touchableOpacityDefaultProps,
    activeOpacity: touchableOpacityDefaultProps.activeOpacity ?? 0.8,
  };
}
