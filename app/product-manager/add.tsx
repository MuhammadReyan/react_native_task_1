import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useProducts } from "./ProductsContext";

export default function AddProductScreen() {
  const { addProduct } = useProducts();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Product</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Product Name"
        style={styles.input}
      />
      <TextInput
        value={price}
        onChangeText={setPrice}
        placeholder="Price"
        keyboardType="numeric"
        style={styles.input}
      />
      {!!error && <Text style={styles.errorText}>{error}</Text>}
      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => {
          if (!title.trim() || !price.trim()) {
            setError("Both fields are required.");
            return;
          }

          const numericPrice = Number(price);
          if (Number.isNaN(numericPrice) || numericPrice <= 0) {
            setError("Please enter a valid price.");
            return;
          }

          addProduct({ title: title.trim(), price: numericPrice });
          setTitle("");
          setPrice("");
          setError("");
        }}
      >
        <Text style={styles.actionButtonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  actionButton: {
    backgroundColor: "#0066cc",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
  },
  actionButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  errorText: {
    color: "red",
    marginBottom: 12,
  },
});
