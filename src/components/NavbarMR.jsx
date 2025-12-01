import React from 'react';
import { Navbar, Container, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function NavbarMR() {
  const { cart } = useCart();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm rounded mb-3">
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          style={{ fontWeight: 700, color: '#2b6e4a' }}
        >
          Mis Raíces
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/#categories">Categorías</Nav.Link>
            <Nav.Link as={Link} to="/#about">La Misión</Nav.Link>

            <Nav.Link as={Link} to="/search">Buscar</Nav.Link>
            <Nav.Link as={Link} to="/artesano/subir">Subir artesanía</Nav.Link>

            {/* CARRITO */}
            <Nav.Link as={Link} to="/carrito" style={{ fontWeight: 600 }}>
              🛒 Carrito ({count})
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
