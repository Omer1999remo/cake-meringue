import Header from '@/components/Header';
import Menu from '@/components/Menu';
import CartDrawer from '@/components/CartDrawer';
import { INSTAGRAM, PHONE } from '@/lib/products';

const STEPS = [
  { n: '١', title: 'اختر ما يناسب مناسبتك', text: 'كيك كامل، ميرينغ، أو شرائح. أضفها إلى الطلب.' },
  {
    n: '٢',
    title: 'أرسل الطلب',
    text: (
      <>عبر واتساب، أو اتصل على <bdi>{PHONE}</bdi>، أو راسلنا على إنستغرام <bdi>{INSTAGRAM}</bdi>.</>
    ),
  },
  { n: '٣', title: 'استلم طلبك من المحل', text: 'يكون جاهزاً في الوقت المتفق عليه.' },
];

function HeroCake() {
  return (
    <svg viewBox="0 0 460 480" className="hero-cake">
      <ellipse cx="240" cy="438" rx="190" ry="26" fill="#7B1633" opacity="0.18" />
      <ellipse cx="230" cy="424" rx="190" ry="26" fill="#fff" stroke="#7B1633" strokeWidth="6" />
      <rect x="76" y="290" width="308" height="124" rx="22" fill="#E8694F" stroke="#7B1633" strokeWidth="6" />
      <rect x="76" y="326" width="308" height="22" fill="#FFF0EA" stroke="#7B1633" strokeWidth="6" />
      <rect x="104" y="196" width="252" height="104" rx="22" fill="#EF6F94" stroke="#7B1633" strokeWidth="6" />
      <path d="M104 236c16 18 30 18 46 0s30 18 46 0 30 18 46 0 30 18 46 0 28 14 44 0v-30H104z" fill="#FFF0EA" stroke="#7B1633" strokeWidth="6" strokeLinejoin="round" />
      <path d="M150 196c-30-4-40-34-16-50 8-24 40-28 56-12 14-26 56-26 70-2 22-10 50 8 42 34 20 6 22 30 0 30z" fill="#fff" stroke="#7B1633" strokeWidth="6" strokeLinejoin="round" />
      <path d="M196 134c14-26 36-38 52-34-8 10-12 22-12 34" fill="#fff" stroke="#7B1633" strokeWidth="6" strokeLinejoin="round" />
      <path d="M170 172c16 4 34 4 52 0M240 160c16 6 30 6 46 0" fill="none" stroke="#F7B5C2" strokeWidth="6" strokeLinecap="round" />
      <circle cx="358" cy="70" r="10" fill="#E8694F" stroke="#7B1633" strokeWidth="5" />
      <circle cx="92" cy="130" r="8" fill="#EF6F94" stroke="#7B1633" strokeWidth="5" />
      <circle cx="404" cy="170" r="7" fill="#fff" stroke="#7B1633" strokeWidth="5" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="blob blob-a" aria-hidden="true" />
          <div className="blob blob-b" aria-hidden="true" />
          <div className="hero-text">
            <span className="badge">تم الافتتاح</span>
            <h1 className="wordmark">كيك ميرينغ</h1>
            <p className="tagline">لحظات حلوة تبدأ من هنا</p>
            <p className="lead">كيك طازج وميرينغ هش لكل مناسبة، من قطعة صغيرة لك إلى كيكة كاملة لعيد ميلاد أو لمّة عائلة.</p>
            <div className="cta-row">
              <a className="btn btn-solid" href="#menu">اختر طلبك</a>
              <a className="btn btn-outline" href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
                شاهد أعمالنا
              </a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true"><HeroCake /></div>
        </section>

        <Menu />

        <section className="order" id="order">
          <h2>كيف تطلب؟</h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.n}>
                <span className="num">{s.n}</span>
                <div><strong>{s.title}</strong><span>{s.text}</span></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="visit" id="visit">
          <div className="shopfront" aria-hidden="true">
            <div className="arch" />
            <div className="counter" />
          </div>
          <div className="visit-card">
            <h2>زوروا المحل</h2>
            <p>واجهة زجاجية، جدران بلون المرجان، وكاونتر خشبي دافئ. تعالوا واختاروا بأعينكم.</p>
            <dl>
              <div><dt>الهاتف</dt><dd><a href={`tel:${PHONE}`}><bdi>{PHONE}</bdi></a></dd></div>
              <div><dt>إنستغرام</dt><dd><a href={`https://instagram.com/${INSTAGRAM}`} target="_blank" rel="noopener noreferrer"><bdi>@{INSTAGRAM}</bdi></a></dd></div>
              <div><dt>العنوان</dt><dd>[العنوان والحي]</dd></div>
              <div><dt>الدوام</dt><dd>[أيام وساعات العمل]</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p className="neon">كيك ميرينغ</p>
        <p>Cake Meringue · لحظات حلوة تبدأ من هنا</p>
        <p><bdi>{PHONE}</bdi> · <bdi>@{INSTAGRAM}</bdi></p>
      </footer>

      <CartDrawer />
    </>
  );
}
