'use client';

import { useState } from 'react';
import ProductArt from './ProductArt';
import { useCart } from './CartProvider';
import { CATEGORIES, PRODUCTS } from '@/lib/products';

function AddButton({ id }) {
  const { change } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      className={`add${added ? ' added' : ''}`}
      onClick={() => {
        change(id, 1);
        setAdded(true);
        setTimeout(() => setAdded(false), 900);
      }}
    >
      {added ? 'أُضيف ✓' : 'أضف للطلب'}
    </button>
  );
}

export default function Menu() {
  const [filter, setFilter] = useState('all');
  const items = PRODUCTS.filter((p) => filter === 'all' || p.cat === filter);

  return (
    <section className="menu" id="menu">
      <div className="section-head">
        <h2>ما نقدمه</h2>
        <p>أضف ما تريد إلى الطلب وأرسله لنا على واتساب. الأسعار تُحدَّد عند الطلب.</p>
      </div>
      <div className="tabs" role="tablist" aria-label="تصنيفات المنتجات">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={filter === c.id}
            className={`tab${filter === c.id ? ' is-active' : ''}`}
            onClick={() => setFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="grid" aria-live="polite">
        {items.map((p, i) => (
          <article key={p.id} className={`card ${p.tone}`} style={{ animationDelay: `${i * 60}ms` }}>
            <div className="card-art"><ProductArt cat={p.cat} c1={p.art[0]} c2={p.art[1]} /></div>
            <div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
            <div className="card-foot">
              <span className="price">{p.price ? `${p.price} ر.س` : 'اسأل عن السعر'}</span>
              <AddButton id={p.id} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
