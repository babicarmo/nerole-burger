import React from "react";
import { View, Text, StyleSheet } from "react-native";

type Props = {
  name: string;
  price: number;
};

export default function ProductCard({ name, price }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.price}>R$ {price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#777",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  title: { color: "#fff", fontSize: 18 },
  price: { color: "#ddd" },
});
