// Sample items: replace names, descriptions and prices with the real menu.
// A null price shows "اسأل عن السعر" (ask about the price).
export const WHATSAPP = '966562826430'; // 0562826430 in international format (assumes Saudi Arabia)
export const PHONE = '0562826430';
export const INSTAGRAM = 'Mering.cake';

export const CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'cake', label: 'كيك كامل' },
  { id: 'meringue', label: 'ميرينغ' },
  { id: 'slice', label: 'شرائح' },
];

export const PRODUCTS = [
  { id: 'c1', cat: 'cake', name: 'كيكة الفانيلا والفراولة', desc: 'طبقات فانيلا ناعمة مع كريمة وفراولة طازجة.', price: null, tone: 't-rose', art: ['#FFFFFF', '#EF6F94'] },
  { id: 'c2', cat: 'cake', name: 'كيكة الشوكولاتة', desc: 'شوكولاتة غنية بكريمة خفيفة.', price: null, tone: 't-burgundy', art: ['#8A5A3C', '#F7B5C2'] },
  { id: 'c3', cat: 'cake', name: 'كيكة الريد فلفت', desc: 'قوام مخملي وكريمة جبن.', price: null, tone: 't-coral', art: ['#C0263F', '#FFFFFF'] },
  { id: 'm1', cat: 'meringue', name: 'ميرينغ فانيلا', desc: 'هشة من الخارج وتذوب في الفم.', price: null, tone: 't-cream', art: ['#FFFFFF', '#F7B5C2'] },
  { id: 'm2', cat: 'meringue', name: 'ميرينغ فراولة', desc: 'بنكهة الفراولة ولون وردي.', price: null, tone: 't-rose', art: ['#F7B5C2', '#EF6F94'] },
  { id: 'm3', cat: 'meringue', name: 'ميرينغ شوكولاتة', desc: 'ميرينغ بلمسة كاكاو.', price: null, tone: 't-coral', art: ['#B98563', '#FFFFFF'] },
  { id: 's1', cat: 'slice', name: 'شريحة فانيلا', desc: 'قطعة واحدة تكفي لحظة حلوة.', price: null, tone: 't-cream', art: ['#FFE9B8', '#EF6F94'] },
  { id: 's2', cat: 'slice', name: 'شريحة شوكولاتة', desc: 'للأخذ معك أو للجلوس والاستمتاع.', price: null, tone: 't-burgundy', art: ['#8A5A3C', '#F7B5C2'] },
  { id: 's3', cat: 'slice', name: 'شريحة فراولة', desc: 'كريمة وفراولة على قاعدة طرية.', price: null, tone: 't-rose', art: ['#FFFFFF', '#E8694F'] },
];

export const byId = (id) => PRODUCTS.find((p) => p.id === id);
