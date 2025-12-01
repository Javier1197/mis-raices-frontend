// src/components/PaymentMethodSelector.jsx
import React from "react";
import { Card, Form } from "react-bootstrap";

export default function PaymentMethodSelector({ method, setMethod }) {
  return (
    <Card className="p-3 mt-3">
      <h5>Método de pago</h5>

      <Form.Check
        type="radio"
        label="Tarjeta de crédito / débito"
        name="paymethod"
        checked={method === "card"}
        onChange={() => setMethod("card")}
      />

      <Form.Check
        type="radio"
        label="PayPal"
        name="paymethod"
        checked={method === "paypal"}
        onChange={() => setMethod("paypal")}
      />

      <Form.Check
        type="radio"
        label="Transferencia bancaria"
        name="paymethod"
        checked={method === "transfer"}
        onChange={() => setMethod("transfer")}
      />
    </Card>
  );
}
