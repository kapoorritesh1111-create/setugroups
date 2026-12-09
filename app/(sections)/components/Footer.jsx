import Link from 'next/link';
import {Brand} from './Header';
import s from '../styles/header.module.css';

export default function Footer({locale='en'}) {
 const hi=locale==='hi';
 const groups=[
  [hi?'उत्पाद':'Products',[['SETU Flow','/products/setu-flow'],['SETU Track','/products/setu-track'],['Finaveli','/products/finaveli']]],
  [hi?'विशेषज्ञता':'Expertise',[[hi?'परामर्श':'Consulting','/expertise/enterprise-transformation'],[hi?'इंजीनियरिंग':'Engineering','/expertise/product-engineering'],[hi?'व्यावहारिक AI':'Applied AI','/expertise/applied-ai-automation']]],
  [hi?'कंपनी':'Company',[[hi?'हमारी कहानी':'Our story','/company#our-story'],[hi?'नेतृत्व':'Leadership','/company#leadership'],[hi?'संपर्क':'Contact','/contact']]],
  [hi?'और जानें':'Explore',[[hi?'उद्योग':'Industries','/industries'],[hi?'उपयोग के उदाहरण':'Use cases','/case-studies'],[hi?'समाचार':'Newsroom','/newsroom']]]
 ];
 return <footer className={s.footer}>
  <div className={s.footerGrid}>
   <div className={s.footerBrand}><Brand locale={locale}/><p>{hi?'कारोबार, तकनीक और बुद्धिमत्ता को जोड़ते हैं।':'Connecting business, technology and intelligence.'}</p></div>
   {groups.map(([label,links])=><div key={label}><h2>{label}</h2>{links.map(([name,url])=><Link href={`/${locale}${url}`} key={url}>{name}</Link>)}</div>)}
  </div>
  <div className={s.legal}><span>© {new Date().getFullYear()} SETU Groups LLC.</span>
   <Link href={`/${locale}/privacy`}>{hi?'गोपनीयता':'Privacy'}</Link>
   <Link href={`/${locale}/terms`}>{hi?'शर्तें':'Terms'}</Link>
  </div>
 </footer>;
}
