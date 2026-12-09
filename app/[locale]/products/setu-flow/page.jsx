import { DetailPage, interiorMetadata } from '../../../(sections)/components/InteriorPages';
import { products } from '../../../../data/interior.mjs';

const product = products['setu-flow'];

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return interiorMetadata(locale, '/products/setu-flow', product);
}

export default async function Page({ params }) {
  const { locale } = await params;
  return <DetailPage locale={locale} group="products" slug="setu-flow" entry={product} />;
}
