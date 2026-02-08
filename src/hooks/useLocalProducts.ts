import { useEffect, useState } from "react";
import { defaultProducts } from "@/data/products";
import type { Product } from "@/types/product";

export function useLocalProducts(): [
  Product[],
  React.Dispatch<React.SetStateAction<Product[]>>,
] {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : defaultProducts;
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  return [products, setProducts];
}
