import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center gap-2 bg-background px-6">
      <Text className="text-h1 text-text-primary">EnglishBuddy</Text>
      <Text className="text-center text-body-medium text-text-secondary">
        Edit src/app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}
