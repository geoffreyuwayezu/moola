import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

export default function TwoFA() {
  const router = useRouter();
  const [code, setCode] = useState("");

  const verify = () => {
    if (code.length === 6) {
      router.replace("/(app)/dashboard");
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>
        Enter 2FA Code
      </Text>

      <TextInput
        placeholder="6-digit OTP"
        value={code}
        onChangeText={setCode}
        keyboardType="numeric"
        maxLength={6}
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <TouchableOpacity
        onPress={verify}
        style={{ backgroundColor: "blue", padding: 15 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>
          Verify
        </Text>
      </TouchableOpacity>
    </View>
  );
}