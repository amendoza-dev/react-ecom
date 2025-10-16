import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

export default function Orders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const q = query(collection(db, 'orders'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }
    load();
  }, [user]);

  if (!user) return <div>Inicia sesión para ver tus órdenes.</div>;
  if (!orders.length) return <div>No tienes órdenes todavía.</div>;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Mis compras</h2>
      {orders.map(o => (
        <div key={o.id} className="bg-white p-4 rounded shadow mb-3">
          <div>Orden: {o.id}</div>
          <div>Fecha: {o.createdAt?.toDate ? o.createdAt.toDate().toLocaleString() : '—'}</div>
          <div>Total: ${o.total}</div>
          <ul>
            {o.items.map(it => <li key={it.productId}>{it.title} x {it.qty}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}