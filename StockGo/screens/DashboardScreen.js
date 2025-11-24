import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function DashboardScreen({ route }) {
  const { user } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome, {user}!</Text>
      <Text style={styles.subtext}>This is your dashboard.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    fontSize: 24,
    fontWeight: "bold",
  },

  subtext: {
    fontSize: 16,
    marginTop: 10,
  },
});
