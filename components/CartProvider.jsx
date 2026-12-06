'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { WHATSAPP, byId } from '@/lib/products';

const CartContext = createContext(null);
const KEY = 'mering-cart';

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (saved && typeof saved === 'object') setCart(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {}
  }, [cart]);

  const change = useCallback((id, delta) => {
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) + delta };
      if (next[id] <= 0) delete next[id];
      return next;
    });
  }, []);

  const value = useMemo(() => {
    const items = Object.entries(cart)
      .filter(([id]) => byId(id))
      .map(([id, qty]) => ({ product: byId(id), qty }));
    const count = items.reduce((n, i) => n + i.qty, 0);
    const whatsappLink = (name, note) => {
      const lines = ['السلام عليكم، أرغب بطلب:', ...items.map((i) => `- ${i.product.name} × ${i.qty}`)];
      if (name.trim()) lines.push(`الاسم: ${name.trim()}`);
      if (note.trim()) lines.push(`ملاحظات: ${note.trim()}`);
      return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
    };
    return { items, count, change, open, setOpen, whatsappLink };
  }, [cart, change, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
