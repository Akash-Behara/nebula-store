import { Header } from "@/components/Header";
import { useLocalProducts } from "@/hooks/useLocalProducts";
import { Home } from "@/pages/Home";
import { ProductPage } from "@/pages/ProductPage";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import type { Product } from "./types/product";

export default function App() {
  const [products, setProducts] = useLocalProducts();
  const [cart, setCart] = useState<Product[]>([]);

  return (
    <div className="min-h-screen min-w-screen bg-gradient-to-br from-slate-950 to-indigo-950 text-white">
      <Header cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Home products={products} />} />

        <Route
          path="/product/:id"
          element={
            <ProductPage
              products={products}
              setProducts={setProducts}
              onAdd={(p) => setCart((c) => [...c, p])}
            />
          }
        />
      </Routes>
    </div>
  );
}
