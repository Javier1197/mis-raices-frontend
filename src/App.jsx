import React from 'react';
import { Routes, Route } from 'react-router-dom';

import NavbarMR from './components/NavbarMR';
import FooterMR from './components/FooterMR';

import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import AddProduct from './pages/AddProduct';
import ArtisanPage from './pages/ArtisanPage';

export default function App() {
  return (
    <>
      <NavbarMR />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/artesano/subir" element={<AddProduct />} />

        {/* NUEVA RUTA DEL ARTESANO */}
        <Route path="/artesano/:id" element={<ArtisanPage />} />
      </Routes>

      <FooterMR />
    </>
  );
}
