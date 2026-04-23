import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Bills() {
  const router = useRouter();

  const categories = [
    "EUCL Electricity",
    "WASAC Water",
    "School Fees",
    "Internet",
    "TV Subscription",
  ];

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Pay Bills
      </Text>

      {categories.map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => router.push("/(app)/history")}
          style={{
            padding: 15,
            backgroundColor: "white",
            marginTop: 10,
            borderRadius: 10,
          }}
        >
          <Text>{item}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}