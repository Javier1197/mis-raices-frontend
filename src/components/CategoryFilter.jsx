import React from 'react';
import { ButtonGroup, Button } from 'react-bootstrap';

const categories = ['All','Textiles','Cerámica','Madera','Joyería'];

export default function CategoryFilter({ selected, onSelect }){
  return (
    <ButtonGroup className="mb-3" aria-label="Categorias">
      {categories.map(cat => (
        <Button
          key={cat}
          variant={ selected === cat ? 'success' : 'outline-secondary' }
          onClick={() => onSelect(cat)}
        >
          {cat}
        </Button>
      ))}
    </ButtonGroup>
  )
}
