import ContactCTA from '../../(sections)/components/ContactCTA';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    title: locale === 'hi' ? 'संपर्क | SETU Groups' : 'Contact | SETU Groups',
    description: locale === 'hi'
      ? 'सॉफ़्टवेयर, उद्यम परिवर्तन और साझेदारी के बारे में SETU Groups से संपर्क करें।'
      : 'Contact SETU Groups about software, enterprise transformation and partnerships.',
    alternates: {
      canonical: `/${locale}/contact`,
      languages: { en: '/en/contact', hi: '/hi/contact' }
    }
  };
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <ContactCTA locale={locale} />;
}
