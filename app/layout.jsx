import { Lalezar, IBM_Plex_Sans_Arabic } from 'next/font/google';
import { CartProvider } from '@/components/CartProvider';
import './globals.css';

const display = Lalezar({ weight: '400', subsets: ['arabic', 'latin'], variable: '--font-display', display: 'swap' });
const body = IBM_Plex_Sans_Arabic({ weight: ['400', '500', '600'], subsets: ['arabic', 'latin'], variable: '--font-body', display: 'swap' });

export const metadata = {
  title: 'كيك ميرينغ | Cake Meringue',
  description: 'كيك ميرينغ: كيك طازج وميرينغ هش. لحظات حلوة تبدأ من هنا. تم الافتتاح.',
};

export const viewport = {
  themeColor: '#7B1633',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${display.variable} ${body.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
