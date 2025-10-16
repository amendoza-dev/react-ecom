import React from 'react';
import { useCart } from '../contexts/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="bg-white p-4 rounded shadow">
      <img src={product.image || 'https://via.placeholder.com/400'} alt={product.title} className="h-48 w-full object-cover rounded" />
      <h3 className="font-semibold mt-2">{product.title}</h3>
      <p className="text-sm text-gray-600">{product.description}</p>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-lg font-bold">${product.price}</div>
        <button onClick={() => addToCart(product)} className="px-3 py-1 bg-blue-600 text-white rounded">Agregar</button>
      </div>
    </div>
  );
}