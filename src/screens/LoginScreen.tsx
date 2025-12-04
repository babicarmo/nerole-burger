import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppRoutes";

type Props = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");

  function handleLogin() {
    if (email === "admin@email.com" && senha === "admin@admin") {
      navigation.replace("Home");
    } else {
      setError("Credenciais inválidas");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>NELORE BURGER</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        onChangeText={setEmail}
        value={email}
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        onChangeText={setSenha}
        value={senha}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>LOGAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#555",
  },
  title: { fontSize: 32, color: "#fff", marginBottom: 40, fontWeight: "bold" },
  input: {
    width: "90%",
    backgroundColor: "#eee",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  btn: {
    backgroundColor: "black",
    padding: 12,
    borderRadius: 10,
    marginTop: 20,
    width: "90%",
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "bold" },
  error: { color: "red", marginTop: 10 },
});
