
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../constants/colors";

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🗓️</Text>
      <Text style={styles.title}>No Events Yet</Text>
      <Text style={styles.subtitle}>
        Your schedule is clear. Add an event to get started.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 25,
    paddingTop:30,
      paddingBottom:30
  },
  emoji: {
    fontSize: 45,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.black,
  },
  subtitle: {
    fontSize: 13,
    color: colors.secondaryText,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
});
