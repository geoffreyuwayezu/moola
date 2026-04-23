import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Success() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold", color: "green" }}>
        Transaction Successful 🎉
      </Text>

      <TouchableOpacity
        onPress={() => router.replace("/(app)/dashboard")}
        style={{ marginTop: 20, padding: 15, backgroundColor: "black" }}
      >
        <Text style={{ color: "white" }}>Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );
}