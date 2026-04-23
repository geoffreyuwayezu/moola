import { View, Text, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function Fee() {
  const router = useRouter();
  const { recipient, amount } = useLocalSearchParams();

  const fee = Number(amount) * 0.02; // 2% mock fee
  const total = Number(amount) + fee;

  const next = () => {
    router.push({
      pathname: "/(app)/send/confirm",
      params: { recipient, amount, fee, total },
    });
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text>Amount: {amount} RWF</Text>
      <Text>Fee (2%): {fee}</Text>
      <Text>Total: {total}</Text>

      <TouchableOpacity
        onPress={next}
        style={{ backgroundColor: "green", padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Continue
        </Text>
      </TouchableOpacity>
    </View>
  );
}