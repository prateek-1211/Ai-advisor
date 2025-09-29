import React, { useState } from "react";
import { View, TextInput, Button, ScrollView, Text, StyleSheet, ActivityIndicator } from "react-native";
import axios from "axios";
import ProductCard from "./components/ProductCard";

export default function AdvisorScreen() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false); 

  const handleSearch = async () => {
    setLoading(true); 
    setResults([]);   
    try {
      const response = await axios.post("http://localhost:5000/recommend", { query });
      setResults(response.data.recommendations || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>AI Product Advisor</Text>
      <TextInput
        style={styles.input}
        placeholder="Describe your needs..."
        value={query}
        onChangeText={setQuery}
      />
      <Button title="Find Products" onPress={handleSearch} />

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={{ marginTop: 8 }}>Searching products...</Text>
        </View>
      ) : (
        <ScrollView>
          {results.map((item, index) => (
            <ProductCard key={index} productCard={item} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, borderRadius: 8, marginBottom: 15 },
  loaderContainer: { 
    marginTop: 20, 
    alignItems: "center", 
    justifyContent: "center" 
  }
});
