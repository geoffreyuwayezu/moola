import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f7fb",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>
        Moola Plus
      </Text>

      <Text style={{ marginTop: 10, textAlign: "center", color: "#6b7280" }}>
        Secure Digital Payments for Rwanda
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/(app)/dashboard")}
        style={{
          marginTop: 30,
          backgroundColor: "#1e7a4d",
          padding: 15,
          borderRadius: 12,
          width: "100%",
        }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Get Started
        </Text>
      </TouchableOpacity>
    </View>
  );
}
