import { notFound } from 'next/navigation';
import { DetailPage, interiorMetadata } from '../../../(sections)/components/InteriorPages';
import { groups } from '../../../../data/interior.mjs';

const entries = groups['industries'];
function findEntry(slug) {
  if (!Object.hasOwn(entries, slug)) notFound();
  return entries[slug];
}

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(entries).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  return interiorMetadata(locale, `/industries/${slug}`, findEntry(slug));
}

export default async function Page({ params }) {
  const { locale, slug } = await params;
  return <DetailPage locale={locale} group="industries" slug={slug} entry={findEntry(slug)} />;
}
