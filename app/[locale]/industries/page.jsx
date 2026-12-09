import { CatalogPage, interiorMetadata } from '../../(sections)/components/InteriorPages';
import { indexes } from '../../../data/interior.mjs';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return interiorMetadata(locale, '/industries', indexes['industries']);
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <CatalogPage locale={locale} name="industries" />;
}
