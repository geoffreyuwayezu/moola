import { View, Text, TouchableOpacity, FlatList } from "react-native";
import { useRouter } from "expo-router";

type Route =
  | "/(app)/send/recipient"
  | "/(app)/bills"
  | "/(app)/airtime"
  | "/(app)/history";

export default function Dashboard() {
  const router = useRouter();

  const balance = 245680;

  const actions: { id: string; title: string; route: Route }[] = [
    { id: "1", title: "Send Money", route: "/(app)/send/recipient" },
    { id: "2", title: "Pay Bills", route: "/(app)/bills" },
    { id: "3", title: "Buy Airtime", route: "/(app)/airtime" },
    { id: "4", title: "History", route: "/(app)/history" },
  ];

  const transactions = [
    { id: "1", title: "Sent to John", amount: "-5,000 RWF", status: "Success" },
    { id: "2", title: "EUCL Bill", amount: "-10,000 RWF", status: "Success" },
    { id: "3", title: "Airtime MTN", amount: "-2,000 RWF", status: "Pending" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f7fb", padding: 20 }}>

      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Moola Plus
      </Text>

      <View
        style={{
          backgroundColor: "#1e7a4d",
          padding: 20,
          borderRadius: 16,
          marginTop: 15,
        }}
      >
        <Text style={{ color: "white", opacity: 0.8 }}>
          Wallet Balance
        </Text>
        <Text style={{ color: "white", fontSize: 30, fontWeight: "700" }}>
          {balance.toLocaleString()} RWF
        </Text>
      </View>

      <Text style={{ marginTop: 20, fontWeight: "600" }}>
        Quick Actions
      </Text>

      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 10 }}>
        {actions.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => router.push(item.route)}
            style={{
              width: "48%",
              backgroundColor: "white",
              padding: 15,
              borderRadius: 14,
            }}
          >
            <Text style={{ fontWeight: "600" }}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={{ marginTop: 25, fontWeight: "600" }}>
        Recent Transactions
      </Text>

      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 10 }}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "white",
              padding: 15,
              borderRadius: 12,
              marginBottom: 10,
            }}
          >
            <Text style={{ fontWeight: "600" }}>{item.title}</Text>
            <Text style={{ color: "#6b7280" }}>{item.amount}</Text>
            <Text style={{ fontSize: 12 }}>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}
