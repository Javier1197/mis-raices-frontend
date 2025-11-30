import React, { useState } from 'react';
import productsData from '../data/products';
import CategoryFilter from '../components/CategoryFilter';
import ProductCard from '../components/ProductCard';
import ProductDetailModal from '../components/ProductDetailModal';
import { Container } from 'react-bootstrap';

export default function HomePage(){
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  const items = category === 'All'
    ? productsData
    : productsData.filter(p => p.category === category);

  function handleView(prod){
    setSelected(prod);
    setShowDetail(true);
  }

  return (
    <Container className="app-container">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-text">
          <h1 id="hero-heading">Mis Raíces — Arte y tradición</h1>
          <p>
            Plataforma que conecta directamente a artesanos de comunidades indígenas mexicanas con personas que valoran la autenticidad y el comercio justo.
          </p>
          <p style={{marginTop:12}}>
            <strong style={{color:'#2b6e4a'}}>Misión:</strong> preservar y compartir tradiciones artesanales.
          </p>
        </div>
      </section>

      <section id="categories">
        <h3 style={{marginBottom:12}}>Explorar por categoría</h3>
        <CategoryFilter selected={category} onSelect={setCategory} />
        <div className="products-grid" role="list">
          {items.map(p => (
            <div key={p.id} role="listitem">
              <ProductCard product={p} onView={handleView} />
            </div>
          ))}
        </div>
      </section>

      <section id="about" style={{marginTop:30}}>
        <h5>¿Por qué Mis Raíces?</h5>
        <p className="small-muted">
          Cada pieza cuenta una historia: materiales locales, técnicas ancestrales y un vínculo directo con la comunidad. Este demo es una interfaz sin backend — en próximos sprints agregaremos gestión, subidas y carrito real.
        </p>
      </section>

      <ProductDetailModal show={showDetail} onHide={() => setShowDetail(false)} product={selected} />
    </Container>
  )
}

