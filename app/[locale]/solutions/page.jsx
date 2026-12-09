import { StandalonePage, interiorMetadata } from '../../(sections)/components/InteriorPages';
import { standalone } from '../../../data/interior.mjs';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return interiorMetadata(locale, '/solutions', standalone['solutions']);
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <StandalonePage locale={locale} name="solutions" />;
}
