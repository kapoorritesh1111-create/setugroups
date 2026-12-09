import {i18n} from '../i18n-config';
import {groups} from '../data/interior.mjs';

const routes = [
 '', '/products', '/products/setu-flow', '/products/setu-track', '/products/finaveli',
 '/solutions', '/expertise', '/expertise/enterprise-transformation', '/expertise/cloud-atlassian',
 '/expertise/applied-ai-automation', '/expertise/product-engineering', '/expertise/program-delivery',
 '/industries', '/industries/packaging-manufacturing', '/industries/global-trade',
 '/industries/accounting-professional-services', '/industries/enterprise-technology',
 '/innovation', '/company', '/contact', '/case-studies', '/newsroom', '/privacy', '/terms',
 ...Object.keys(groups['case-studies']).map((slug)=>'/case-studies/'+slug)
];

export default function sitemap() {
 const base=(process.env.NEXT_PUBLIC_SITE_URL||'https://www.setugroups.com').replace(/\/$/,'');
 return i18n.locales.flatMap(locale=>routes.map(path=>({
  url:`${base}/${locale}${path}`,
  alternates:{languages:{en:`${base}/en${path}`,hi:`${base}/hi${path}`,'x-default':`${base}/en${path}`}}
 })));
}
