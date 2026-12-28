import {i18n} from '../../../i18n-config';
import {workPages} from '../../../lib/work-route.mjs';
export const dynamic='force-static';
export function GET(){
 const origin='https://crewglobe.ge';
 const nodes=['',...workPages.map(p=>'/'+p)].flatMap(suffix=>i18n.locales.map(locale=>`<url><loc>${origin}/${locale}${suffix}</loc>${i18n.locales.map(lang=>`<xhtml:link rel="alternate" hreflang="${lang}" href="${origin}/${lang}${suffix}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${origin}/ka${suffix}"/></url>`)).join('');
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${nodes}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
