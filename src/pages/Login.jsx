import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

export default function Login() {
  const { user, signInWithGoogle } = useAuth();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';
  if (user) return <Navigate to={from} replace />;
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Inicia sesión</h2>
      <button onClick={signInWithGoogle} className="px-4 py-2 bg-blue-600 text-white rounded">Continuar con Google</button>
    </div>
  );
}