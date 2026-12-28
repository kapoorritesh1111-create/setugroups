import Link from 'next/link';
import { cookieCopy } from '../../../lib/cookie-policy.mjs';
import { crewglobe } from '../../../lib/crewglobe-brand.mjs';
import {Brand} from './Header';
import chrome from './site-chrome.mjs';
import s from '../styles/header.module.css';

export default function Footer({locale='en'}) {
 const t=chrome[locale]||chrome.en;
 const f=t.footer;
 const groups=[
  [t.nav[0],[['SETU Flow','/products/setu-flow'],['CrewGlobe','/products/setu-workspace'],['SETU Track','/products/setu-track'],['Finaveli','/products/finaveli']]],
  [t.nav[1],[[f[0],'/expertise/enterprise-transformation'],[f[1],'/expertise/product-engineering'],[f[2],'/expertise/applied-ai-automation']]],
  [t.nav[3],[[f[3],'/company#our-story'],[f[4],'/company#founder'],[f[5],'/contact']]],
  [f[6],[[t.nav[2],'/industries'],[f[7],'/case-studies'],[f[8],'/newsroom']]]
 ];
 return <footer className={s.footer}>
  <div className={s.footerGrid}>
   <div className={s.footerBrand}><Brand locale={locale}/><p>{f[9]}</p></div>
   {groups.map(([label,links])=><div key={label}><h2>{label}</h2>{links.map(([name,url])=><Link href={name==='CrewGlobe'?`${crewglobe.origin}/${locale}`:`/${locale}${url}`} key={url}>{name}</Link>)}</div>)}
  </div>
  <div className={s.legal}><span>© {new Date().getFullYear()} SETU Groups LLC.</span>
   <Link href={`/${locale}/privacy`}>{f[10]}</Link>
   <Link href={`/${locale}/privacy#cookies`}>{(cookieCopy[locale] || cookieCopy.en).link}</Link>
   <Link href={`/${locale}/terms`}>{f[11]}</Link>
  </div>
 </footer>;
}
