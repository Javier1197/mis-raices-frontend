// src/components/ProductList.jsx
import React from "react";
import { Card, Row, Col } from "react-bootstrap";

const ProductList = ({ products }) => {
  return (
    <Row className="g-4">
      {products.map((p) => (
        <Col key={p.id} xs={12} sm={6} md={4} lg={3}>
          <Card className="shadow-sm">
            <Card.Img
              variant="top"
              src={p.images[0]}
              alt={p.title}
              style={{ height: "200px", objectFit: "cover" }}
            />
            <Card.Body>
              <Card.Title>{p.title}</Card.Title>
              <Card.Text><strong>${p.price}</strong></Card.Text>
              <Card.Text style={{ fontSize: "0.9rem" }}>{p.category}</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;
