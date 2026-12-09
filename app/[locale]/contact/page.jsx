import ContactCTA from '../../(sections)/components/ContactCTA';

import { languageAlternates, localeTag } from '../../../i18n-config';

const contactMetadata={
  en:['Contact', 'Contact SETU Groups about software, enterprise transformation and partnerships.'],
  hi:['संपर्क', 'सॉफ़्टवेयर, उद्यम परिवर्तन और साझेदारी के बारे में SETU Groups से संपर्क करें।'],
  ka:['კონტაქტი', 'დაუკავშირდით SETU Groups-ს პროგრამული უზრუნველყოფის, საწარმოთა გარდაქმნისა და პარტნიორობის საკითხებზე.'],
  ru:['Контакты', 'Свяжитесь с SETU Groups по вопросам программного обеспечения, трансформации предприятий и партнёрства.'],
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const [label,description]=contactMetadata[locale]||contactMetadata.en;
  const title=`${label} | SETU Groups`;
  const url=`/${locale}/contact`;
  return {
    title,
    description,
    alternates: {
      canonical:url,
      languages:languageAlternates('/contact'),
    },
    openGraph:{title,description,url,type:'website',siteName:'SETU Groups',locale:localeTag[locale],images:[{url:'/story/open-graph.jpg',width:1200,height:630,alt:title}]},
  };
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <ContactCTA locale={locale} />;
}
