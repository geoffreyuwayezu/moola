import { View, Text, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function Confirm() {
  const router = useRouter();
  const { recipient, amount, fee, total } = useLocalSearchParams();

  const send = () => {
    router.push("/(app)/send/success");
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text>Recipient: {recipient}</Text>
      <Text>Amount: {amount}</Text>
      <Text>Fee: {fee}</Text>
      <Text>Total: {total}</Text>

      <TouchableOpacity
        onPress={send}
        style={{ backgroundColor: "red", padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Confirm Send
        </Text>
      </TouchableOpacity>
    </View>
  );
}