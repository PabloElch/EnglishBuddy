import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { images } from "@/constants/images";
import { colors, fontFamily, fontWeight } from "@/theme";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-4 bg-background px-6">
      <View className="flex-row items-center justify-center">
        <Image
          source={images.mascotLogo}
          style={{ width: 80, height: 80 }}
          contentFit="contain"
        />
        <Text
          className="-ml-2 text-text-primary"
          style={{ fontFamily: fontFamily.bold, fontWeight: fontWeight.bold, fontSize: 32, lineHeight: 38 }}
        >
          EnglishBuddy
        </Text>
      </View>
      <Text
        className="text-center text-text-secondary"
        style={{ fontFamily: fontFamily.regular, fontWeight: fontWeight.regular, fontSize: 14, lineHeight: 22 }}
      >
        Your AI language teacher.
      </Text>
      <Link href="/onboarding" asChild>
        <Pressable
          accessibilityRole="link"
          className="mt-2 rounded-2xl bg-lingua-deep-purple px-8 py-4 active:opacity-90"
        >
          <Text
            style={{
              fontFamily: fontFamily.semibold,
              fontWeight: fontWeight.semibold,
              fontSize: 16,
              color: colors.background,
            }}
          >
            Open Onboarding
          </Text>
        </Pressable>
      </Link>
    </View>
  );
}
