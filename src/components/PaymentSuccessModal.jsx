// src/components/PaymentSuccessModal.jsx
import React from "react";
import { Modal, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

/**
 * Props:
 *  - show
 *  - onHide
 *  - orderId (string, opcional)
 */
export default function PaymentSuccessModal({ show, onHide, orderId }) {
  const navigate = useNavigate();

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Pago exitoso</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>Tu pago ha sido procesado con éxito 🎉</p>
        <p className="small text-muted">Gracias por apoyar a los artesanos. Conserva el número de orden:</p>

        <div style={{wordBreak:'break-all', fontWeight:700, fontSize:'1rem'}}>{orderId || '—'}</div>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="success"
          onClick={() => {
            onHide();
            navigate("/");
          }}
        >
          Volver al inicio
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
