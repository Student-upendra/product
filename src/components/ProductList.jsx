/* कोई import की ज़रूरत नहीं, ये सिर्फ function है */
export default function ProductList({ products }) {
  return (
    <div style={{ marginTop: 20 }}>
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10,
            borderRadius: 6,
          }}
        >
          <h3>{p.name}</h3>
          <p>Price: ${p.price}</p>
          <p>Category: {p.category}</p>
        </div>
      ))}
    </div>
  );
}
