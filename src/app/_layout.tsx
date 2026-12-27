import "../../global.css";

import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts([
    {
      fontFamily: "Poppins",
      fontDefinitions: [
        {
          path: require("../../assets/fonts/Poppins-Regular.ttf"),
          weight: 400,
        },
        {
          path: require("../../assets/fonts/Poppins-Medium.ttf"),
          weight: 500,
        },
        {
          path: require("../../assets/fonts/Poppins-SemiBold.ttf"),
          weight: 600,
        },
        {
          path: require("../../assets/fonts/Poppins-Bold.ttf"),
          weight: 700,
        },
      ],
    },
  ]);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack>
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      <Stack.Screen name="auth" options={{ headerShown: false }} />
      <Stack.Screen name="sign-in" options={{ headerShown: false }} />
    </Stack>
  );
}
