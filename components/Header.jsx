'use client';

import { useState } from 'react';
import { PHONE } from '@/lib/products';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header" id="top">
      <a className="brand" href="#top">كيك ميرينغ</a>
      <button
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav"
        aria-label="القائمة"
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
      <nav className={`nav${open ? ' open' : ''}`} id="nav" onClick={(e) => e.target.closest('a') && close()}>
        <a href="#menu">المنتجات</a>
        <a href="#order">كيف تطلب</a>
        <a href="#visit">زوروا المحل</a>
        <a className="btn btn-solid btn-sm" href={`tel:${PHONE}`}>اتصل الآن</a>
      </nav>
    </header>
  );
}
