// src/pages/CartPage.jsx
import React from "react";
import { useCart } from "../context/CartContext";
import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { cart, removeFromCart, total, clearCart } = useCart();
  const navigate = useNavigate();

  return (
    <Container className="mt-4">
      <h2>Tu Carrito</h2>

      {cart.length === 0 && <p>Tu carrito está vacío.</p>}

      {cart.map((item) => (
        <div
          key={item.id}
          className="d-flex align-items-center justify-content-between border-bottom py-3"
        >
          <div>
            <h6>{item.title}</h6>
            <p className="m-0">
              <strong>${item.price.toFixed(2)}</strong> • Cantidad: {item.qty}
            </p>
          </div>

          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => removeFromCart(item.id)}
          >
            Eliminar
          </Button>
        </div>
      ))}

      {cart.length > 0 && (
        <>
          <h4 className="mt-3">Total: ${total.toFixed(2)}</h4>

          <div className="mt-3 d-flex gap-3">
            <Button variant="secondary" onClick={clearCart}>
              Vaciar carrito
            </Button>

            <Button
              variant="success"
              onClick={() => navigate("/checkout")}
            >
              Proceder al pago
            </Button>
          </div>
        </>
      )}
    </Container>
  );
}
