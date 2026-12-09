import { DetailPage, interiorMetadata } from '../../../(sections)/components/InteriorPages';
import { products } from '../../../../data/interior.mjs';

const product = products['setu-track'];

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return interiorMetadata(locale, '/products/setu-track', product);
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <DetailPage locale={locale} group="products" slug="setu-track" entry={product} />;
}
