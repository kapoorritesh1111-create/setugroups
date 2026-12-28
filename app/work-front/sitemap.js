import {i18n, languageAlternates} from '../../i18n-config';
export default function sitemap(){
  const base='https://crewglobe.com';
  return i18n.locales.map(locale=>({url:`${base}/${locale}`,alternates:{languages:languageAlternates('',base)}}));
}
