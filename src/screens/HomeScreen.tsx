import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { categories } from "../data/products";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppRoutes";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MENU</Text>

      {categories.map((cat) => (
        <TouchableOpacity
          key={cat.id}
          style={styles.btn}
          onPress={() =>
            navigation.navigate("Category", { category: cat.name })
          }
        >
          <Text style={styles.btnText}>{cat.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#555", padding: 20 },
  title: { fontSize: 28, color: "#fff", marginVertical: 20 },
  btn: {
    backgroundColor: "#777",
    padding: 15,
    borderRadius: 10,
    marginTop: 12,
  },
  btnText: { color: "#fff", fontSize: 18 },
});
