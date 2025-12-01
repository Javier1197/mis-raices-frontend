// src/components/PaymentSecurityModal.jsx
import React, { useState } from "react";
import { Modal, Button, Spinner, Row, Col, ProgressBar } from "react-bootstrap";

/**
 * PaymentSecurityModal
 * Props:
 *  - show (bool)
 *  - onHide (fn)
 *  - summary: {items: [], total}
 *  - method: 'card'|'paypal'|'transfer'
 *  - cardInfo: object (optional)
 *  - onSecureConfirmed(orderId) : callback when simulated secure payment completed
 */
export default function PaymentSecurityModal({ show, onHide, summary, method, cardInfo, onSecureConfirmed }) {
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  // simple simulated Luhn-ish numeric check (very light — it's just UX)
  function validateCardNumber(num) {
    if (!num) return false;
    const cleaned = String(num).replace(/\s+/g, '');
    return cleaned.length >= 12; // simple minimal check for demo
  }

  async function runSecurityFlow() {
    setError("");
    // basic validation depending on method
    if (method === "card" && !validateCardNumber(cardInfo?.number)) {
      setError("Número de tarjeta inválido (simulación).");
      return;
    }

    setBusy(true);
    setProgress(10);

    // Simular pasos: tokenización -> verificación antifraude -> confirmación
    await delayProgress(500, 40);
    await delayProgress(700, 70);
    await delayProgress(600, 95);

    // generar orderId simulado
    const orderId = 'MR-' + Math.random().toString(36).substring(2, 10).toUpperCase();

    // fila de seguridad final
    setProgress(100);
    await new Promise(res => setTimeout(res, 450));

    setBusy(false);
    setProgress(0);

    // callback con orderId
    onSecureConfirmed(orderId);
  }

  function delayProgress(ms, to) {
    return new Promise(res => {
      setTimeout(() => {
        setProgress(to);
        res();
      }, ms);
    });
  }

  return (
    <Modal show={show} onHide={() => { if (!busy) { setError(''); onHide(); }}} centered>
      <Modal.Header closeButton={!busy}>
        <Modal.Title>Verificación de pago seguro</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p className="small text-muted">Se realizará una verificación segura antes de procesar su pago. Esto es una simulación de seguridad en el demo.</p>

        <Row className="mb-2">
          <Col><strong>Artículos</strong></Col>
          <Col className="text-end"><strong>Total</strong></Col>
        </Row>

        {summary.items.map(it => (
          <Row key={it.id} className="mb-1">
            <Col style={{fontSize:'.95rem'}}>{it.title} × {it.qty}</Col>
            <Col className="text-end" style={{fontSize:'.95rem'}}>${(it.price * it.qty).toFixed(2)}</Col>
          </Row>
        ))}

        <hr />

        <Row>
          <Col><strong>Método</strong></Col>
          <Col className="text-end">{method === 'card' ? 'Tarjeta' : method === 'paypal' ? 'PayPal' : 'Transferencia'}</Col>
        </Row>

        {error && <div className="text-danger mt-3">{error}</div>}

        {busy && (
          <>
            <div className="d-flex align-items-center gap-2 mt-3">
              <Spinner animation="border" size="sm" />
              <div className="small">Procesando verificación segura...</div>
            </div>
            <ProgressBar animated now={progress} className="mt-3" />
          </>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" disabled={busy} onClick={onHide}>Cancelar</Button>
        <Button variant="success" onClick={runSecurityFlow} disabled={busy}>
          {busy ? 'Verificando...' : 'Confirmar pago seguro'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
