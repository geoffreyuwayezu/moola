import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";

export default function Amount() {
  const router = useRouter();
  const { recipient } = useLocalSearchParams();
  const [amount, setAmount] = useState("");

  const presets = [5000, 10000, 20000, 50000];

  const next = () => {
    if (amount) {
      router.push({
        pathname: "/(app)/send/fee",
        params: { recipient, amount },
      });
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 18 }}>Recipient: {recipient}</Text>

      <TextInput
        placeholder="Enter amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginTop: 20 }}
      />

      <View style={{ flexDirection: "row", marginTop: 15, gap: 10 }}>
        {presets.map((p) => (
          <TouchableOpacity
            key={p}
            onPress={() => setAmount(String(p))}
            style={{
              padding: 10,
              backgroundColor: "#eee",
              borderRadius: 8,
            }}
          >
            <Text>{p / 1000}K</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        onPress={next}
        style={{ backgroundColor: "blue", padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Calculate Fee
        </Text>
      </TouchableOpacity>
    </View>
  );
}