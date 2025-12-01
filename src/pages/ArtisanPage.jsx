import React from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card } from 'react-bootstrap';
import products from '../data/products';

export default function ArtisanPage() {
  const { id } = useParams();

  // productos creados por este artesano
  const artisanProducts = products.filter(p => p.artisan?.id === id);

  // obtener nombre
  const artisanName = artisanProducts[0]?.artisan?.name || "Artesano desconocido";

  return (
    <Container className="mt-4 mb-5">
      <h2 className="mb-3" style={{ color: '#2b6e4a', fontWeight: 700 }}>
        {artisanName}
      </h2>

      <p className="text-muted mb-4">
        Artesanías creadas por este artesano.
      </p>

      <Row>
        {artisanProducts.map(product => (
          <Col key={product.id} md={4} className="mb-4">
            <Card className="shadow-sm h-100">
              <Card.Img
                variant="top"
                src={product.images[0]}
                style={{ height: 220, objectFit: 'cover' }}
              />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text className="text-muted small">
                  {product.category} • {product.origin}
                </Card.Text>
                <p className="fw-bold mb-0">${product.price.toFixed(2)}</p>
              </Card.Body>
            </Card>
          </Col>
        ))}

        {artisanProducts.length === 0 && (
          <Col>
            <p>No hay artesanías registradas para este artesano.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
}
