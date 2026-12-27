import { Image } from "expo-image";
import { useState } from "react";
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { SpeechBubble } from "@/components/SpeechBubble";
import { images } from "@/constants/images";
import { colors, fontFamily, fontWeight } from "@/theme";

type Area = { width: number; height: number };

const BASE_ILLUSTRATION_SIZE = 410;

export default function OnboardingScreen() {
  const [area, setArea] = useState<Area>({ width: 0, height: 0 });

  const onIllustrationLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setArea((previous) =>
      previous.width === width && previous.height === height
        ? previous
        : { width, height },
    );
  };

  const boxSize =
    area.width > 0
      ? Math.min(area.width * 1.05, Math.max(240, area.height - 12), 460)
      : 0;
  const scale = boxSize / BASE_ILLUSTRATION_SIZE;
  const overhang = (boxSize - area.width) / 2;

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <View className="flex-1 bg-background">
        <View className="flex-row items-center justify-center pt-2">
          <Image
            source={images.mascotLogo}
            style={styles.logo}
            contentFit="contain"
          />
          <Text className="-ml-2 text-text-primary" style={styles.wordmark}>
            EnglishBuddy
          </Text>
        </View>

        <View className="px-9 pt-8">
          <Text style={styles.heading}>
            Your AI language{"\n"}
            <Text style={styles.headingAccent}>teacher</Text>.
          </Text>
          <Text className="mt-3 text-text-secondary" style={styles.subtitle}>
            Real conversations, personalized{"\n"}lessons, anytime, anywhere.
          </Text>
        </View>

        <View
          className="relative flex-1"
          onLayout={onIllustrationLayout}
        >
          {boxSize > 0 && (
            <View
              style={[
                styles.illustration,
                {
                  left: (area.width - boxSize) / 2,
                  width: boxSize,
                  height: boxSize,
                },
              ]}
            >
              <Image
                source={images.mascotWelcome}
                style={{
                  width: boxSize,
                  height: boxSize,
                  transform: [{ translateX: 10 * scale }],
                }}
                contentFit="contain"
              />
              <SpeechBubble
                text="Hello!"
                bubbleColor="#EBF4FF"
                textColor="#0D132B"
                rotate="-6deg"
                tail="right"
                style={{
                  position: "absolute",
                  left: overhang + area.width * 0.105,
                  top: 17 * scale,
                }}
              />
              <SpeechBubble
                text="¡Hola!"
                bubbleColor="#F2F0FF"
                textColor="#5B3BF6"
                rotate="6deg"
                tail="left"
                fontWeight="semibold"
                style={{
                  position: "absolute",
                  right: overhang + area.width * 0.12,
                  top: 1 * scale,
                }}
              />
              <SpeechBubble
                text="你好!"
                bubbleColor="#FDF1EE"
                textColor="#FF4D4F"
                rotate="8deg"
                tail="left"
                fontWeight="semibold"
                style={{
                  position: "absolute",
                  right: overhang + 12,
                  top: 76 * scale,
                }}
              />
            </View>
          )}
        </View>

        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Get Started</Text>
          <View style={styles.chevronWrap}>
            <View style={styles.chevron} />
          </View>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 80,
    height: 80,
  },
  wordmark: {
    fontFamily: fontFamily.bold,
    fontWeight: fontWeight.bold,
    fontSize: 32,
    lineHeight: 38,
  },
  heading: {
    fontFamily: fontFamily.bold,
    fontWeight: fontWeight.bold,
    fontSize: 32,
    lineHeight: 42,
    color: colors.textPrimary,
  },
  headingAccent: {
    fontFamily: fontFamily.bold,
    fontWeight: fontWeight.bold,
    color: colors.linguaDeepPurple,
  },
  subtitle: {
    fontFamily: fontFamily.regular,
    fontWeight: fontWeight.regular,
    fontSize: 16,
    lineHeight: 26,
  },
  illustration: {
    position: "absolute",
    bottom: 0,
  },
  button: {
    height: 70,
    marginHorizontal: 28,
    marginBottom: 12,
    borderRadius: 20,
    backgroundColor: colors.linguaDeepPurple,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonText: {
    fontFamily: fontFamily.semibold,
    fontWeight: fontWeight.semibold,
    fontSize: 20,
    lineHeight: 28,
    color: "#FFFFFF",
  },
  chevronWrap: {
    position: "absolute",
    right: 28,
    top: 0,
    bottom: 0,
    justifyContent: "center",
  },
  chevron: {
    width: 12,
    height: 12,
    borderTopWidth: 2.5,
    borderRightWidth: 2.5,
    borderColor: "#FFFFFF",
    transform: [{ rotate: "45deg" }],
  },
});
