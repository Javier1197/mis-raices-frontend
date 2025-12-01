import React, { useState } from 'react';
import products from '../data/products';

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const filteredProducts = products.filter(p => {
    const text = query.toLowerCase();
    return (
      p.title.toLowerCase().includes(text) ||
      p.description.toLowerCase().includes(text) ||
      p.category.toLowerCase().includes(text) ||
      p.origin.toLowerCase().includes(text)
    );
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2>Buscar artesanías</h2>

      <input
        type="text"
        placeholder="Ej: bordado, barro, jaguar..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "500px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid #ddd"
        }}
      />

      <h3>Resultados ({filteredProducts.length})</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px"
        }}
      >
        {filteredProducts.map(product => (
          <div
            key={product.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "10px",
              padding: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
            }}
          >
            <img
              src={product.images[0]}
              alt={product.title}
              style={{
                width: "100%",
                borderRadius: "8px",
                marginBottom: "10px"
              }}
            />
            <h4>{product.title}</h4>
            <p style={{ fontSize: "14px", color: "#666" }}>{product.category}</p>
            <p><strong>${product.price}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
}
