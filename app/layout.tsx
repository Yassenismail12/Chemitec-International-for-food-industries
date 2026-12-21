import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import 'lenis/dist/lenis.css';
import './globals.css';
import Header from '@/components/Header';
import CustomCursor from '@/components/CustomCursor';
import MotionProvider from '@/components/MotionProvider';
import InquiryProvider from '@/components/InquiryModal';
import { SITE } from '@/lib/site';

const lufga = localFont({
  src: [
    { path: './fonts/lufga-light.woff2', weight: '300' },
    { path: './fonts/lufga-regular.woff2', weight: '400' },
    { path: './fonts/lufga-medium.woff2', weight: '500' },
    { path: './fonts/lufga-semibold.woff2', weight: '600' },
    { path: './fonts/lufga-bold.woff2', weight: '700' },
    { path: './fonts/lufga-extrabold.woff2', weight: '800' },
    { path: './fonts/lufga-black.woff2', weight: '900' },
  ],
  variable: '--font-lufga',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Chemitec International | Food Ingredients, Enzyme Solutions & Lab Technologies',
    template: '%s | Chemitec International',
  },
  description:
    'Chemitec International is a leading provider of food ingredients, functional solutions, laboratory technologies, and technical services, backed by over 30 years of industry expertise.',
  keywords: [
    'food ingredients', 'enzyme solutions', 'flour improvers', 'laboratory technologies', 'bakery ingredients',
    'pasta improvers', 'Chemitec International', 'food industry solutions', 'Perten', 'Chopin',
  ],
  icons: { icon: '/images/logo-mark.webp' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    images: [{ url: '/images/photos/quality.webp', width: 1920, height: 1281 }],
  },
  referrer: 'strict-origin-when-cross-origin',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#081329',
};

// Applies the saved theme before first paint (light by default) to avoid a flash
const themeBoot = `try{var t=localStorage.getItem('chemitec-theme')||'light';var d=document.documentElement;t==='light'?d.setAttribute('data-theme','light'):d.removeAttribute('data-theme')}catch(e){document.documentElement.setAttribute('data-theme','light')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={lufga.variable} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <CustomCursor />
        <MotionProvider />
        <InquiryProvider>
          <Header />
          {children}
        </InquiryProvider>
      </body>
    </html>
  );
}
