// src/pages/CheckoutPage.jsx
import React, { useState } from "react";
import { Container, Button, Form, Card } from "react-bootstrap";
import { useCart } from "../context/CartContext";
import PaymentSuccessModal from "../components/PaymentSuccessModal";
import PaymentMethodSelector from "../components/PaymentMethodSelector";
import PaymentSecurityModal from "../components/PaymentSecurityModal";

export default function CheckoutPage() {
  const { getSummary, clearCart } = useCart();
  const { items, total } = getSummary();

  const [method, setMethod] = useState("card");
  const [showSuccess, setShowSuccess] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const [cardInfo, setCardInfo] = useState({
    name: "",
    number: "",
    expiration: "",
    cvv: ""
  });

  function handleRequestSecurity() {
    // Validaciones UI mínimas previas a la verificación
    if (items.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    if (method === "card") {
      if (!cardInfo.name || !cardInfo.number || !cardInfo.expiration || !cardInfo.cvv) {
        alert("Completa los datos de la tarjeta antes de continuar.");
        return;
      }
    }

    // abrir modal de verificación segura
    setShowSecurity(true);
  }

  // callback cuando el modal de seguridad confirma y genera orderId
  function handleSecureConfirmed(generatedOrderId) {
    // cerrar modal de seguridad
    setShowSecurity(false);

    // Simular confirmación final del pago (aquí podría llamarse a API real)
    // Vaciar carrito y mostrar modal de éxito con orderId
    clearCart();
    setOrderId(generatedOrderId);
    setShowSuccess(true);
  }

  return (
    <Container className="mt-4">
      <h2>Finalizar compra</h2>

      <Card className="p-3 mt-3">
        <h5>Resumen del pedido</h5>
        {items.map((item) => (
          <p key={item.id}>
            {item.title} — {item.qty} × ${item.price.toFixed(2)}
          </p>
        ))}
        <h4>Total: ${total.toFixed(2)}</h4>
      </Card>

      <PaymentMethodSelector method={method} setMethod={setMethod} />

      {method === "card" && (
        <Card className="p-3 mt-3">
          <h5>Pago con tarjeta</h5>

          <Form.Group className="mb-2">
            <Form.Label>Nombre en la tarjeta</Form.Label>
            <Form.Control
              value={cardInfo.name}
              onChange={(e) => setCardInfo({ ...cardInfo, name: e.target.value })}
            />
          </Form.Group>

          <Form.Group className="mb-2">
            <Form.Label>Número</Form.Label>
            <Form.Control
              value={cardInfo.number}
              onChange={(e) => setCardInfo({ ...cardInfo, number: e.target.value })}
            />
          </Form.Group>

          <div className="d-flex gap-2">
            <Form.Group className="w-50 mb-2">
              <Form.Label>Expiración</Form.Label>
              <Form.Control
                value={cardInfo.expiration}
                onChange={(e) => setCardInfo({ ...cardInfo, expiration: e.target.value })}
              />
            </Form.Group>

            <Form.Group className="w-50 mb-2">
              <Form.Label>CVV</Form.Label>
              <Form.Control
                value={cardInfo.cvv}
                onChange={(e) => setCardInfo({ ...cardInfo, cvv: e.target.value })}
              />
            </Form.Group>
          </div>
        </Card>
      )}

      {method === "paypal" && (
        <Card className="p-3 mt-3">
          <h5>Pago con PayPal</h5>
          <p>Serás redirigido a PayPal en la versión real. En este demo es simulado.</p>
        </Card>
      )}

      {method === "transfer" && (
        <Card className="p-3 mt-3">
          <h5>Transferencia bancaria</h5>
          <p>CLABE de ejemplo: 1234 5678 9012 3456</p>
        </Card>
      )}

      <Button className="mt-3" variant="success" onClick={handleRequestSecurity}>
        Pagar ahora
      </Button>

      {/* Modal de seguridad (nuevo) */}
      <PaymentSecurityModal
        show={showSecurity}
        onHide={() => setShowSecurity(false)}
        summary={{ items, total }}
        method={method}
        cardInfo={cardInfo}
        onSecureConfirmed={handleSecureConfirmed}
      />

      {/* Modal de éxito (muestra orderId) */}
      <PaymentSuccessModal
        show={showSuccess}
        onHide={() => setShowSuccess(false)}
        orderId={orderId}
      />
    </Container>
  );
}
