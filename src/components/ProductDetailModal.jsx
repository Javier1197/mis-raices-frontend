import React, { useState } from 'react';
import { Modal, Button, Row, Col, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function ProductDetailModal({ show, onHide, product }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  React.useEffect(() => {
    setActive(0);
    setZoom(false);
  }, [product, show]);

  if (!product) return null;

  return (
    <Modal show={show} onHide={onHide} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>{product.title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Row>
          {/* IMAGEN PRINCIPAL */}
          <Col md={6} className="mb-3">
            <div style={{ cursor: 'zoom-in' }} onClick={() => setZoom(!zoom)}>
              <Image
                src={product.images[active]}
                alt={product.title}
                className="zoom-img"
                rounded
              />
            </div>

            {/* MINIATURAS */}
            <div className="d-flex gap-2 mt-2">
              {product.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`thumb-${i}`}
                  style={{
                    height: 48,
                    width: 64,
                    objectFit: 'cover',
                    borderRadius: 8,
                    border: i === active ? '2px solid #2b6e4a' : '1px solid #ddd',
                    cursor: 'pointer'
                  }}
                  onClick={() => setActive(i)}
                />
              ))}
            </div>
          </Col>

          {/* DETALLES */}
          <Col md={6}>
            <h5>${product.price.toFixed(2)}</h5>
            <p className="small-muted">{product.origin} • {product.category}</p>

            {/* Nombre del Artesano (HU-MR-017) */}
            <p style={{ marginTop: '-4px' }}>
              <strong>Artesano:</strong>{' '}
              <Link
                to={`/artesano/${product.artisan?.id}`}
                style={{ color: '#2b6e4a', fontWeight: 500 }}
                onClick={onHide}
              >
                {product.artisan?.name}
              </Link>
            </p>

            <p>{product.description}</p>

            <div className="mt-4 d-flex gap-2">
              <Button variant="success" disabled>Agregar al carrito</Button>
              <Button
                variant="outline-secondary"
                onClick={() => alert('Demo: Sin backend, simulando compra.')}
              >
                Comprar ahora
              </Button>
            </div>

            <hr />
            <p className="small-muted" style={{ fontSize: '.85rem' }}>
              Click en la imagen para ampliar (zoom). En demo la acción usa modal local.
            </p>
          </Col>
        </Row>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>Cerrar</Button>
      </Modal.Footer>
    </Modal>
  );
}
