import { Stack } from "expo-router";
import React from "react";
import { ProductsProvider } from "./ProductsContext";

export default function ProductManagerLayout() {
  return (
    <ProductsProvider>
      <Stack />
    </ProductsProvider>
  );
}
