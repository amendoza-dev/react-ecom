import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Orders from './pages/Orders';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar siempre visible */}
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          {/* Página pública */}
          <Route path="/" element={<Home />} />

          {/* Checkout y Orders protegidos */}
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Orders />
              </ProtectedRoute>
            }
          />

          {/* Página de login */}
          <Route path="/login" element={<Login />} />

          {/* Ruta fallback */}
          <Route path="*" element={<div>404 - Página no encontrada</div>} />
        </Routes>
      </main>
    </div>
  );
}