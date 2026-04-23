import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Airtime() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");

  const buy = () => {
    if (phone && amount) {
      router.push("/(app)/history"); // simulate success flow
    }
  };

  const presets = [500, 1000, 2000, 5000];

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Buy Airtime
      </Text>

      <TextInput
        placeholder="Phone number"
        value={phone}
        onChangeText={setPhone}
        style={{ borderWidth: 1, padding: 10, marginTop: 20 }}
      />

      <TextInput
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
        style={{ borderWidth: 1, padding: 10, marginTop: 10 }}
      />

      <View style={{ flexDirection: "row", marginTop: 10, gap: 10 }}>
        {presets.map((p) => (
          <TouchableOpacity
            key={p}
            onPress={() => setAmount(String(p))}
            style={{ padding: 10, backgroundColor: "#eee", borderRadius: 6 }}
          >
            <Text>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        onPress={buy}
        style={{ backgroundColor: "green", padding: 15, marginTop: 20 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Buy Airtime
        </Text>
      </TouchableOpacity>
    </View>
  );
}