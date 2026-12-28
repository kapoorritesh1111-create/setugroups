import {i18n, languageAlternates} from '../../i18n-config';
import {workPages} from '../../lib/work-route.mjs';
export default function sitemap(){
 const base='https://crewglobe.com';
 return ['',...workPages.map(p=>'/'+p)].flatMap(suffix=>i18n.locales.map(locale=>({url:`${base}/${locale}${suffix}`,alternates:{languages:languageAlternates(suffix,base)}})));
}
