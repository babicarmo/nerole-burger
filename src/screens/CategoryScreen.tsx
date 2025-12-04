import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { products } from "../data/products";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppRoutes";

type Props = NativeStackScreenProps<RootStackParamList, "Category">;

export default function CategoryScreen({ route, navigation }: Props) {
  const { category } = route.params;
  const items = products[category];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{category}</Text>

      <ScrollView>
        {items.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => navigation.navigate("EditProduct", { product: item })}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardPrice}>R$ {item.price}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#555", padding: 20 },
  title: { fontSize: 26, color: "#fff", marginBottom: 20 },
  card: {
    backgroundColor: "#888",
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  cardTitle: { fontSize: 20, color: "#fff" },
  cardPrice: { color: "#ddd" },
});
