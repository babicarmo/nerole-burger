import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppRoutes";

type Props = NativeStackScreenProps<RootStackParamList, "EditProduct">;

export default function EditProductScreen({ route, navigation }: Props) {
  const { product } = route.params;

  const [name, setName] = useState(product.name);
  const [desc, setDesc] = useState(product.description);
  const [price, setPrice] = useState(String(product.price));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>EDITAR PRODUTO</Text>

      <TextInput value={name} onChangeText={setName} style={styles.input} />
      <TextInput
        value={desc}
        onChangeText={setDesc}
        style={[styles.input, { height: 100 }]}
        multiline
      />
      <TextInput
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        style={styles.input}
      />

      <TouchableOpacity style={styles.btn} onPress={() => navigation.goBack()}>
        <Text style={styles.btnText}>SALVAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#555", padding: 20 },
  title: { fontSize: 26, color: "white", marginBottom: 20 },
  input: {
    backgroundColor: "#eee",
    padding: 12,
    marginBottom: 15,
    borderRadius: 10,
  },
  btn: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontSize: 18 },
});
