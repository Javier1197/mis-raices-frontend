import React from 'react';
import NavbarMR from './components/NavbarMR';
import HomePage from './pages/HomePage';
import { Routes, Route } from 'react-router-dom';

export default function App(){
  return (
    <>
      <NavbarMR />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* futuras rutas: /category, /product/:id, /artesano, /admin */}
      </Routes>
    </>
  )
}
