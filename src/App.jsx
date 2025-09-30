import { useState } from "react";
import ProductList from "./components/ProductList";
import RecommendationForm from "./components/RecommendationForm";

const PRODUCTS = [
  { id: 1, name: "iPhone 14", price: 999, category: "phone" },
  { id: 2, name: "Samsung Galaxy S22", price: 799, category: "phone" },
  { id: 3, name: "Google Pixel 7", price: 599, category: "phone" },
  { id: 4, name: "Dell XPS 13", price: 1200, category: "laptop" },
  { id: 5, name: "MacBook Air", price: 999, category: "laptop" },
  { id: 6, name: "Sony WH-1000XM5", price: 399, category: "headphones" },
];

export default function App() {
  const [recs, setRecs] = useState([]);

  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 16px" }}>
      <h1>AI Product Recommendation (Demo)</h1>
      <RecommendationForm products={PRODUCTS} setRecommendations={setRecs} />
      <ProductList products={recs.length ? recs : PRODUCTS} />
    </div>
  );
}
