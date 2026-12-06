const S = { stroke: '#7B1633', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' };

export default function ProductArt({ cat, c1, c2 }) {
  return (
    <svg viewBox="0 0 200 170" aria-hidden="true">
      {cat === 'cake' && (
        <>
          <ellipse cx="100" cy="142" rx="86" ry="12" fill="#fff" {...S} />
          <rect x="34" y="78" width="132" height="58" rx="12" fill={c1} {...S} />
          <path d="M34 100c10 10 18 10 28 0s18 10 28 0 18 10 28 0 18 10 28 0 12 6 20 0" fill={c2} {...S} />
          <ellipse cx="100" cy="78" rx="66" ry="12" fill={c2} {...S} />
          <circle cx="100" cy="62" r="12" fill="#E8694F" {...S} />
          <path d="M100 50c0-8 4-12 8-14" fill="none" {...S} />
        </>
      )}
      {cat === 'meringue' && (
        <>
          <ellipse cx="100" cy="142" rx="70" ry="10" fill="#fff" {...S} />
          <ellipse cx="100" cy="122" rx="52" ry="18" fill={c1} {...S} />
          <ellipse cx="100" cy="100" rx="42" ry="16" fill={c1} {...S} />
          <ellipse cx="100" cy="80" rx="32" ry="14" fill={c1} {...S} />
          <ellipse cx="100" cy="62" rx="22" ry="12" fill={c1} {...S} />
          <path d="M88 56c4-16 12-24 20-26-2 8 0 14 4 26z" fill={c1} {...S} />
          <path d="M64 112c14 8 58 8 72 0M72 92c10 6 46 6 56 0" fill="none" stroke={c2} strokeWidth="4" strokeLinecap="round" />
        </>
      )}
      {cat === 'slice' && (
        <>
          <ellipse cx="100" cy="146" rx="78" ry="10" fill="#fff" {...S} />
          <path d="M40 70h120v66a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z" fill={c1} {...S} />
          <rect x="40" y="92" width="120" height="12" fill="#FFF0EA" {...S} />
          <rect x="40" y="118" width="120" height="12" fill="#FFF0EA" {...S} />
          <path d="M40 70c0-8 6-12 12-12h96c6 0 12 4 12 12v8c-8 8-14 8-22 0s-14 8-22 0-14 8-22 0-14 8-22 0-14 8-22 0-8-2-12-8z" fill={c2} {...S} />
          <circle cx="100" cy="46" r="10" fill="#E8694F" {...S} />
        </>
      )}
    </svg>
  );
}
