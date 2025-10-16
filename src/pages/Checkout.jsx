import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { collection, addDoc, runTransaction, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cart, clearCart, total } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!user) return navigate('/login');
    setLoading(true);
    try {
      const order = {
        userId: user.uid,
        userEmail: user.email,
        items: cart.map(i => ({ productId: i.id, title: i.title, qty: i.qty, price: i.price })),
        total,
        status: 'completed',
        createdAt: serverTimestamp()
      };

      // Primero crear la orden (optimista)
      const orderRef = await addDoc(collection(db, 'orders'), order);

      // Luego decrementar stock con transacciones por producto
      for (const item of cart) {
        const prodRef = doc(db, 'products', item.id);
        await runTransaction(db, async (transaction) => {
          const prodSnap = await transaction.get(prodRef);
          if (!prodSnap.exists()) throw new Error('Producto no existe: ' + item.title);
          const currentStock = prodSnap.data().stock || 0;
          if (currentStock < item.qty) throw new Error(`No hay stock suficiente para ${item.title}`);
          transaction.update(prodRef, { stock: currentStock - item.qty });
        });
      }

      clearCart();
      navigate('/orders', { replace: true });
    } catch (err) {
      console.error(err);
      alert('Error al procesar la orden: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!cart.length) return <div>Tu carrito está vacío.</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <ul>
        {cart.map(i => (
          <li key={i.id} className="flex justify-between py-2 border-b">
            <div>{i.title} x {i.qty}</div>
            <div>${i.price * i.qty}</div>
          </li>
        ))}
      </ul>
      <div className="mt-4 text-right font-bold">Total: ${total}</div>
      <button onClick={handlePlaceOrder} disabled={loading} className="mt-4 px-4 py-2 bg-green-600 text-white rounded">
        {loading ? 'Procesando...' : 'Confirmar compra'}
      </button>
    </div>
  );
}