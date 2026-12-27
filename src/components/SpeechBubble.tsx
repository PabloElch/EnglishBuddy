import { StyleProp, Text, View, ViewStyle } from "react-native";

import { fontFamily, fontWeight as themeFontWeight } from "@/theme";

type SpeechBubbleProps = {
  text: string;
  bubbleColor: string;
  textColor: string;
  rotate: string;
  tail?: "left" | "right";
  fontWeight?: "medium" | "semibold";
  style?: StyleProp<ViewStyle>;
};

export function SpeechBubble({
  text,
  bubbleColor,
  textColor,
  rotate,
  tail = "left",
  fontWeight = "medium",
  style,
}: SpeechBubbleProps) {
  return (
    <View
      className="items-center justify-center rounded-[18px] px-4 py-3"
      style={[
        { backgroundColor: bubbleColor, transform: [{ rotate }] },
        style,
      ]}
    >
      <Text
        style={{
          color: textColor,
          fontFamily:
            fontWeight === "semibold"
              ? fontFamily.semibold
              : fontFamily.medium,
          fontWeight:
            fontWeight === "semibold"
              ? themeFontWeight.semibold
              : themeFontWeight.medium,
          fontSize: 20,
          lineHeight: 28,
        }}
      >
        {text}
      </Text>
      <View
        className="absolute -bottom-[5px] h-[14px] w-[14px] rounded-[2px]"
        style={[
          tail === "left" ? { left: 18 } : { right: 22 },
          { backgroundColor: bubbleColor, transform: [{ rotate: "45deg" }] },
        ]}
      />
    </View>
  );
}
