'use client';

import { useEffect, useRef, useState } from 'react';
import { useCart } from './CartProvider';
import { PHONE } from '@/lib/products';

export default function CartDrawer() {
  const { items, count, change, open, setOpen, whatsappLink } = useCart();
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const closeRef = useRef(null);
  const fabRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) closeRef.current?.focus();
    else if (wasOpen.current) fabRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  const empty = items.length === 0;

  return (
    <>
      <button ref={fabRef} className="cart-fab" aria-label="فتح الطلب" onClick={() => setOpen(true)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 8h14l-1.2 11H6.2z" /><path d="M9 8a3 3 0 0 1 6 0" />
        </svg>
        <span>طلبي</span>
        <span className="count">{count}</span>
      </button>

      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <aside className={`drawer${open ? ' open' : ''}`} aria-hidden={!open} aria-labelledby="drawerTitle">
        <div className="drawer-head">
          <h2 id="drawerTitle">طلبي</h2>
          <button ref={closeRef} className="icon-btn" aria-label="إغلاق" onClick={() => setOpen(false)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <ul className="cart-list">
          {items.map(({ product, qty }) => (
            <li className="cart-item" key={product.id}>
              <b>{product.name}</b>
              <div className="qty">
                <button aria-label="إنقاص" onClick={() => change(product.id, -1)}>−</button>
                <span>{qty}</span>
                <button aria-label="زيادة" onClick={() => change(product.id, 1)}>+</button>
              </div>
            </li>
          ))}
        </ul>
        {empty && <p className="empty">لم تضف شيئاً بعد. اختر من المنتجات.</p>}

        <form className="cart-form" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="custName">الاسم</label>
          <input id="custName" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="custNote">ملاحظات (النكهة، المناسبة، موعد الاستلام)</label>
          <textarea id="custNote" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
          <a
            className="btn btn-solid btn-block"
            href={empty ? '#' : whatsappLink(name, note)}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={empty}
          >
            أرسل الطلب عبر واتساب
          </a>
          <a className="btn btn-outline btn-block" href={`tel:${PHONE}`}>أو اتصل <bdi>{PHONE}</bdi></a>
        </form>
      </aside>
    </>
  );
}
