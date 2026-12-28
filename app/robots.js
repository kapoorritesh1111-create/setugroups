export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.setugroups.com';
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: '/work-front/' }],
    sitemap: `${base}/sitemap.xml`
  };
}
