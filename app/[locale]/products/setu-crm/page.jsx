import { permanentRedirect } from 'next/navigation';

export default async function LegacyCrmPage({ params, searchParams }) {
  const { locale } = await params;
  const query = new URLSearchParams();
  for (const [name, values] of Object.entries(await searchParams)) {
    for (const value of Array.isArray(values) ? values : values == null ? [] : [values]) query.append(name, value);
  }
  const search = query.toString();
  permanentRedirect(`/${locale}/products/setu-flow${search ? `?${search}` : ''}`);
}
