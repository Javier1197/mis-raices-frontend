import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function FooterMR() {
  return (
    <footer className="bg-light text-dark mt-5 pt-4 pb-3 border-top">
      <Container>
        <Row className="text-center text-md-start">

          {/* Columna 1: Marca */}
          <Col md={4} className="mb-3">
            <h5 style={{ fontWeight: 700, color: '#2b6e4a' }}>Mis Raíces</h5>
            <p className="small">
              Preservando y promoviendo el arte tradicional de México.
            </p>
          </Col>

          {/* Columna 2: Enlaces */}
          <Col md={4} className="mb-3">
            <h6 className="fw-bold">Enlaces</h6>
            <ul className="list-unstyled small">
              <li><Link to="/" className="text-dark text-decoration-none">Inicio</Link></li>
              <li><Link to="/search" className="text-dark text-decoration-none">Buscar</Link></li>
              <li><Link to="/artesano/subir" className="text-dark text-decoration-none">Subir Artesanía</Link></li>
            </ul>
          </Col>

          {/* Columna 3: Redes sociales */}
          <Col md={4} className="mb-3">
            <h6 className="fw-bold">Contáctanos</h6>
            <p className="small">contacto@misraices.mx</p>

            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-dark fs-5">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-dark fs-5">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="text-dark fs-5">
                <i className="bi bi-twitter"></i>
              </a>
            </div>
          </Col>
        </Row>

        <Row className="mt-3">
          <Col className="text-center small text-muted">
            © {new Date().getFullYear()} Mis Raíces — Todos los derechos reservados.
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
