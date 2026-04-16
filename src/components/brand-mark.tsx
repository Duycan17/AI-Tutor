import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Text, View } from "react-native";

type BrandMarkProps = {
  title?: string;
  compact?: boolean;
  centered?: boolean;
  variant?: "solid" | "minimal";
};

export function BrandMark({
  title = "EnglishFlow",
  compact = false,
  centered = false,
  variant = "solid",
}: BrandMarkProps) {
  const isMinimal = variant === "minimal";

  return (
    <View
      className={`min-w-0 flex-row items-center gap-3 ${centered ? "justify-center" : ""}`}
    >
      {isMinimal ? (
        <MaterialCommunityIcons
          name="book-open-page-variant"
          size={compact ? 26 : 32}
          color="#067647"
        />
      ) : (
        <View
          className={`items-center justify-center rounded-[24px] bg-brand-700 ${
            compact ? "h-11 w-11" : "h-14 w-14"
          }`}
        >
          <MaterialCommunityIcons
            name="book-open-page-variant"
            size={compact ? 22 : 28}
            color="#FFFFFF"
          />
        </View>
      )}
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.82}
        className={`font-extrabold tracking-[-1px] text-brand-900 ${
          compact ? "text-[24px]" : isMinimal ? "text-[30px]" : "text-[32px]"
        }`}
      >
        {title}
      </Text>
    </View>
  );
}
