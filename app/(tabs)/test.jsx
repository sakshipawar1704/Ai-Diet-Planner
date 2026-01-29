import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Test() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>
        👋 Test Page Loaded!
      </Text>
      <Button title="Go Home" onPress={() => router.push("/")} />
    </View>
  );
}
