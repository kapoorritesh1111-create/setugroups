import './globals.css';

export const metadata = {
  title: 'SETU Groups | Connecting business. Engineering progress.',
  description: 'Intelligent software, enterprise transformation and industry-specific innovation.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.setugroups.com'),
  openGraph: {
    title: 'SETU Groups | Connecting business. Engineering progress.',
    description: 'Software, enterprise consulting and practical AI for the way business works.',
    images: [{ url: '/story/open-graph.jpg', width: 1200, height: 630, alt: 'SETU Groups: Connecting business. Engineering progress.' }]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html: "(function(){var root=document.documentElement;var lang=location.pathname.split('/')[1];if(lang==='en'||lang==='hi')root.lang=lang;try{var saved=localStorage.getItem('theme');root.dataset.theme=saved==='dark'||(saved!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}catch(_){}})();"}} /></head>
      <body>{children}</body>
    </html>
  );
}
