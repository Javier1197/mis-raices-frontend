// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import NavbarMR from './components/NavbarMR';
import FooterMR from './components/FooterMR';

import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import AddProduct from './pages/AddProduct';
import ArtisanPage from './pages/ArtisanPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage'; // ← NUEVO

import { CartProvider } from './context/CartContext';

export default function App() {
  return (
    <CartProvider>
      <NavbarMR />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/artesano/subir" element={<AddProduct />} />
        <Route path="/artesano/:id" element={<ArtisanPage />} />
        <Route path="/carrito" element={<CartPage />} />

        {/* NUEVA RUTA DE PAGO */}
        <Route path="/checkout" element={<CheckoutPage />} />
      </Routes>

      <FooterMR />
    </CartProvider>
  );
}
