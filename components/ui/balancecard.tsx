import React from "react";
import { View, Text } from "react-native";
import { colors } from "./theme";

type Props = {
  balance: number;
};

export default function BalanceCard({ balance }: Props) {
  return (
    <View
      style={{
        backgroundColor: colors.primary,
        padding: 20,
        borderRadius: 18,
      }}
    >
      <Text style={{ color: "white", opacity: 0.8 }}>
        Available Balance
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "700",
          marginTop: 6,
        }}
      >
        {balance.toLocaleString()} RWF
      </Text>
    </View>
  );
}
