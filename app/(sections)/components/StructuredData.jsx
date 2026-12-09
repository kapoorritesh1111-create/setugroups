import Script from 'next/script';

export default function StructuredData() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.setugroups.com';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SETU Groups LLC',
    url: siteUrl,
    logo: `${siteUrl}/story/setu-bridge-3d.webp`,
    description: 'SETU Groups builds intelligent software and helps enterprises modernize technology and operations.',
    slogan: 'Connecting business. Engineering progress.'
  };

  return (
    <Script
      id="setu-org-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
