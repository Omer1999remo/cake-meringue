module.exports=["[project]/components/CartProvider.jsx [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartProvider",
    ()=>CartProvider,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/products.js [app-ssr] (ecmascript)");
'use client';
;
;
;
const CartContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
const KEY = 'mering-cart';
function CartProvider({ children }) {
    const [cart, setCart] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
            if (saved && typeof saved === 'object') setCart(saved);
        } catch  {}
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        try {
            localStorage.setItem(KEY, JSON.stringify(cart));
        } catch  {}
    }, [
        cart
    ]);
    const change = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((id, delta)=>{
        setCart((c)=>{
            const next = {
                ...c,
                [id]: (c[id] || 0) + delta
            };
            if (next[id] <= 0) delete next[id];
            return next;
        });
    }, []);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const items = Object.entries(cart).filter(([id])=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byId"])(id)).map(([id, qty])=>({
                product: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["byId"])(id),
                qty
            }));
        const count = items.reduce((n, i)=>n + i.qty, 0);
        const whatsappLink = (name, note)=>{
            const lines = [
                'السلام عليكم، أرغب بطلب:',
                ...items.map((i)=>`- ${i.product.name} × ${i.qty}`)
            ];
            if (name.trim()) lines.push(`الاسم: ${name.trim()}`);
            if (note.trim()) lines.push(`ملاحظات: ${note.trim()}`);
            return `https://wa.me/${__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["WHATSAPP"]}?text=${encodeURIComponent(lines.join('\n'))}`;
        };
        return {
            items,
            count,
            change,
            open,
            setOpen,
            whatsappLink
        };
    }, [
        cart,
        change,
        open
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CartContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/CartProvider.jsx",
        lineNumber: 46,
        columnNumber: 10
    }, this);
}
const useCart = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(CartContext);
}),"[project]/lib/products.js [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

// Sample items: replace names, descriptions and prices with the real menu.
// A null price shows "اسأل عن السعر" (ask about the price).
__turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES,
    "INSTAGRAM",
    ()=>INSTAGRAM,
    "PHONE",
    ()=>PHONE,
    "PRODUCTS",
    ()=>PRODUCTS,
    "WHATSAPP",
    ()=>WHATSAPP,
    "byId",
    ()=>byId
]);
const WHATSAPP = '966562826430'; // 0562826430 in international format (assumes Saudi Arabia)
const PHONE = '0562826430';
const INSTAGRAM = 'Mering.cake';
const CATEGORIES = [
    {
        id: 'all',
        label: 'الكل'
    },
    {
        id: 'cake',
        label: 'كيك كامل'
    },
    {
        id: 'meringue',
        label: 'ميرينغ'
    },
    {
        id: 'slice',
        label: 'شرائح'
    }
];
const PRODUCTS = [
    {
        id: 'c1',
        cat: 'cake',
        name: 'كيكة الفانيلا والفراولة',
        desc: 'طبقات فانيلا ناعمة مع كريمة وفراولة طازجة.',
        price: null,
        tone: 't-rose',
        art: [
            '#FFFFFF',
            '#EF6F94'
        ]
    },
    {
        id: 'c2',
        cat: 'cake',
        name: 'كيكة الشوكولاتة',
        desc: 'شوكولاتة غنية بكريمة خفيفة.',
        price: null,
        tone: 't-burgundy',
        art: [
            '#8A5A3C',
            '#F7B5C2'
        ]
    },
    {
        id: 'c3',
        cat: 'cake',
        name: 'كيكة الريد فلفت',
        desc: 'قوام مخملي وكريمة جبن.',
        price: null,
        tone: 't-coral',
        art: [
            '#C0263F',
            '#FFFFFF'
        ]
    },
    {
        id: 'm1',
        cat: 'meringue',
        name: 'ميرينغ فانيلا',
        desc: 'هشة من الخارج وتذوب في الفم.',
        price: null,
        tone: 't-cream',
        art: [
            '#FFFFFF',
            '#F7B5C2'
        ]
    },
    {
        id: 'm2',
        cat: 'meringue',
        name: 'ميرينغ فراولة',
        desc: 'بنكهة الفراولة ولون وردي.',
        price: null,
        tone: 't-rose',
        art: [
            '#F7B5C2',
            '#EF6F94'
        ]
    },
    {
        id: 'm3',
        cat: 'meringue',
        name: 'ميرينغ شوكولاتة',
        desc: 'ميرينغ بلمسة كاكاو.',
        price: null,
        tone: 't-coral',
        art: [
            '#B98563',
            '#FFFFFF'
        ]
    },
    {
        id: 's1',
        cat: 'slice',
        name: 'شريحة فانيلا',
        desc: 'قطعة واحدة تكفي لحظة حلوة.',
        price: null,
        tone: 't-cream',
        art: [
            '#FFE9B8',
            '#EF6F94'
        ]
    },
    {
        id: 's2',
        cat: 'slice',
        name: 'شريحة شوكولاتة',
        desc: 'للأخذ معك أو للجلوس والاستمتاع.',
        price: null,
        tone: 't-burgundy',
        art: [
            '#8A5A3C',
            '#F7B5C2'
        ]
    },
    {
        id: 's3',
        cat: 'slice',
        name: 'شريحة فراولة',
        desc: 'كريمة وفراولة على قاعدة طرية.',
        price: null,
        tone: 't-rose',
        art: [
            '#FFFFFF',
            '#E8694F'
        ]
    }
];
const byId = (id)=>PRODUCTS.find((p)=>p.id === id);
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0d43oi9w5l8-v._.js.map