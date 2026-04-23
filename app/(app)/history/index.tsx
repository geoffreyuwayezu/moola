import { View, Text, FlatList } from "react-native";

export default function History() {
  const data = [
    { id: "1", title: "Airtime MTN", amount: "-1000 RWF", status: "Success" },
    { id: "2", title: "EUCL Bill", amount: "-5000 RWF", status: "Success" },
    { id: "3", title: "Sent Money", amount: "-2000 RWF", status: "Pending" },
    { id: "4", title: "Received", amount: "+10000 RWF", status: "Success" },
  ];

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        Transaction History
      </Text>

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 15,
              backgroundColor: "white",
              marginBottom: 10,
              borderRadius: 10,
            }}
          >
            <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
            <Text>{item.amount}</Text>
            <Text style={{ color: "gray" }}>{item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}