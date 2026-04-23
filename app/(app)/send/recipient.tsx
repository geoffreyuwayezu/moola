import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function Recipient() {
  const router = useRouter();
  const [recipient, setRecipient] = useState("");

  const next = () => {
    if (recipient.length > 3) {
      router.push({
        pathname: "/(app)/send/amount",
        params: { recipient },
      });
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Send Money
      </Text>

      <TextInput
        placeholder="Phone number or name"
        value={recipient}
        onChangeText={setRecipient}
        style={{ borderWidth: 1, padding: 10, marginTop: 20 }}
      />

      <TouchableOpacity
        onPress={next}
        style={{ backgroundColor: "green", padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Next
        </Text>
      </TouchableOpacity>
    </View>
  );
}