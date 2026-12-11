import Header from '../(sections)/components/Header';
import Footer from '../(sections)/components/Footer';
import { CookieNotice } from '../(sections)/components/CookieNotice';
import StructuredData from '../(sections)/components/StructuredData';
import '../globals.css';
import { notFound } from 'next/navigation';
import { i18n } from '../../i18n-config';

export const metadata = {
  title: 'SETU Groups | Connecting business. Engineering progress.',
  description: 'Intelligent software, enterprise transformation and industry-specific innovation.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.setugroups.com'),
  openGraph: {
    title: 'SETU Groups | Connecting business. Engineering progress.',
    description: 'Software, enterprise consulting and practical AI for the way business works.',
    images: [{ url: '/story/open-graph.jpg', width: 1200, height: 630, alt: 'SETU Groups: Connecting business. Engineering progress.' }]
  },
  icons: { icon: '/story/setu-favicon.ico' },
  robots: {
    index: true,
    follow: true
  }
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!i18n.locales.includes(locale)) notFound();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html: "(function(){var root=document.documentElement;try{var saved=localStorage.getItem('theme');root.dataset.theme=saved==='dark'||(saved!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}catch(_){}})();"}} /></head>
      <body>
        <div className="siteShell">
          <Header locale={locale} />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer locale={locale} />
          <StructuredData />
          <CookieNotice locale={locale} />
        </div>
      </body>
    </html>
  );
}
