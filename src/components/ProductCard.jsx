// src/components/ProductCard.jsx
import React from "react";
import { Card, Button } from "react-bootstrap";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product, onView }) {
  const { addToCart } = useCart();

  return (
    <Card className="shadow-sm">
      <Card.Img
        variant="top"
        src={product.images[0]}
        style={{ height: 180, objectFit: "cover" }}
      />

      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
          <strong>${product.price.toFixed(2)}</strong>
        </Card.Text>

        <div className="d-flex gap-2">
          <Button variant="outline-success" onClick={() => onView(product)}>
            Ver más
          </Button>

          <Button variant="success" onClick={() => addToCart(product)}>
            + Carrito
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
