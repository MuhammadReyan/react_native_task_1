import React, { createContext, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";

type Product = {
  id: number;
  title: string;
  price: number;
};

type ProductsContextValue = {
  products: Product[];
  addProduct: (product: Omit<Product, "id">) => void;
  loading: boolean;
  error: string | null;
};

const ProductsContext = createContext<ProductsContextValue | undefined>(undefined);

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=10")
      .then((response) => response.json())
      .then((data) => setProducts(data.map((item: any) => ({ id: item.id, title: item.title, price: item.price })) ))
      .catch(() => setError("Unable to fetch products."))
      .finally(() => setLoading(false));
  }, []);

  const addProduct = (product: Omit<Product, "id">) => {
    setProducts((current) => [{ id: Date.now(), ...product }, ...current]);
    Alert.alert("Product added");
  };

  return (
    <ProductsContext.Provider value={{ products, addProduct, loading, error }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts must be used within ProductsProvider");
  }
  return context;
}
