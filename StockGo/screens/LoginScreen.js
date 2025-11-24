import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // For NEA: you can validate with a file or backend later
    if (!username || !password) {
      alert("Please enter both username and password.");
      return;
    }

    navigation.navigate("Dashboard", { user: username });
  };

  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.logo}>
          StockGo <Text style={styles.arrow}>⬆</Text>
        </Text>

        <Text style={styles.label}>Username:</Text>
        <TextInput
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Password:</Text>
        <TextInput
          style={styles.input}
          value={password}
          secureTextEntry
          onChangeText={setPassword}
        />

        <View style={styles.linksRow}>
          <TouchableOpacity>
            <Text style={styles.link}>Forgot password?</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.link}>Sign up</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>LOGIN</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    backgroundColor: "#dce8f4",
    padding: 20,
  },

  box: {
    backgroundColor: "#fff",
    padding: 30,
    borderRadius: 10,
    borderWidth: 3,
    borderColor: "#2f61b8",
    elevation: 6,
  },

  logo: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 40,
    textAlign: "center",
  },

  arrow: {
    color: "#2f61b8",
    fontSize: 32,
  },

  label: {
    fontSize: 14,
    marginTop: 10,
  },

  input: {
    borderWidth: 2,
    borderColor: "#2f61b8",
    borderRadius: 6,
    padding: 10,
    marginTop: 5,
    fontSize: 14,
  },

  linksRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  link: {
    color: "#2f61b8",
    fontSize: 12,
  },

  loginBtn: {
    marginTop: 20,
    backgroundColor: "#2f61b8",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },

  loginText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
