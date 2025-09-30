import { useState } from "react";
import { getRecommendations } from "../api";   // ✅ api.js import

export default function RecommendationForm({ products, setRecommendations }) {
  const [q, setQ] = useState("");

  const handle = async (e) => {
    e.preventDefault();
    const recs = await getRecommendations(q, products);
    console.log("DEBUG:[...]", recs); // console में दिखेगा
    setRecommendations(recs);
  };

  return (
    <form onSubmit={handle} style={{ display: "flex", gap: 8, marginTop: 20 }}>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder='e.g. "phone under $700"'
        style={{ flex: 1, padding: 8 }}
      />
      <button type="submit">Recommend</button>
    </form>
  );
}
