import React from 'react';
import { Card, Button } from 'react-bootstrap';

export default function ProductCard({ product, onView }){
  return (
    <Card className="card-custom">
      <img src={product.images[0]} className="card-img-top" alt={product.title} />
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-1">
          <Card.Title style={{fontSize:'1rem', margin:0}}>{product.title}</Card.Title>
          <span className="small-muted">${product.price.toFixed(2)}</span>
        </div>
        <p className="small-muted mb-2" style={{fontSize:'.85rem'}}>{product.origin}</p>
        <div className="d-flex justify-content-between align-items-center">
          <Button variant="outline-success" size="sm" onClick={() => onView(product)}>Ver</Button>
          <span className="badge-cat small p-2">{product.category}</span>
        </div>
      </Card.Body>
    </Card>
  )
}
