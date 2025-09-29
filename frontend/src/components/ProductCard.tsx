import React from "react";
import { View, Text, StyleSheet } from "react-native";

type ProductCardProps = {
  productCard: {
    name: string;
    category: string;
    price: number | string;
    features?: string[];
    reason?: string;
  };
};

export default function ProductCard({ productCard }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{productCard.name}</Text>
      <Text>Category: {productCard.category}</Text>
      <Text>Price: {productCard.price}</Text>
      <Text>Features: {productCard.features?.join(", ")}</Text>
      <Text style={styles.reason}>{productCard.reason}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    backgroundColor: "#fff",
    elevation: 2
  },
  name: { fontSize: 18, fontWeight: "bold" },
  reason: { marginTop: 5, fontStyle: "italic", color: "gray" }
});