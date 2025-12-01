import React, { useState } from 'react';

export default function AddProduct() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.description || !form.price) {
      setMessage("⚠ Todos los campos son obligatorios.");
      return;
    }

    const newProduct = {
      id: "p" + Date.now(),
      title: form.title,
      description: form.description,
      price: Number(form.price),
      images: [],
      category: "Sin Categoría",
      origin: "Sin origen"
    };

    // guardar en localStorage
    const stored = JSON.parse(localStorage.getItem("artisan_products") || "[]");
    stored.push(newProduct);
    localStorage.setItem("artisan_products", JSON.stringify(stored));

    setMessage("✔ Artesanía registrada con éxito.");

    // limpiar formulario
    setForm({
      title: "",
      description: "",
      price: ""
    });
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Subir nueva artesanía</h2>

      {message && (
        <div style={{ margin: "10px 0", color: "#007b00", fontWeight: "bold" }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <input
          type="text"
          name="title"
          placeholder="Nombre de la artesanía"
          value={form.title}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <textarea
          name="description"
          placeholder="Descripción breve"
          value={form.description}
          onChange={handleChange}
          rows="4"
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <input
          type="number"
          name="price"
          placeholder="Precio"
          value={form.price}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            backgroundColor: "#333",
            color: "white",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Guardar artesanía
        </button>
      </form>
    </div>
  );
}
