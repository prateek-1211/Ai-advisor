import React from "react";
import { SafeAreaView, StyleSheet, StatusBar } from "react-native";
import AdvisorScreen from "../src/AdvisorScreen";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <AdvisorScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa"
  }
});
