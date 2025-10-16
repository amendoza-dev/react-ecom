import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export default function Navbar() {
  const { user, signInWithGoogle, logout } = useAuth();
  const { cart } = useCart();

  return (
    <nav className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">React-Ecom by Alex Mendoza</Link>
        <div className="flex items-center space-x-4">
          <Link to="/">Tienda</Link>
          <Link to="/checkout">Carrito ({cart.length})</Link>
          {user ? (
            <>
              <Link to="/orders">Mis compras</Link>
              <button onClick={logout} className="px-3 py-1 border rounded">Cerrar sesión</button>
              <img src={user.photoURL} alt={user.displayName} className="w-8 h-8 rounded-full"/>
            </>
          ) : (
            <button onClick={signInWithGoogle} className="px-3 py-1 border rounded">Iniciar con Google</button>
          )}
        </div>
      </div>
    </nav>
  );
}
