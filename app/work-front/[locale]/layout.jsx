import '../../globals.css';
import { notFound } from 'next/navigation';
import { i18n } from '../../../i18n-config';
import StandaloneHeader from './StandaloneHeader';
import { StandaloneNotice, StandaloneBrowserPolicy } from './StandaloneNotice';
import chrome from '../../(sections)/components/site-chrome.mjs';
import styles from './layout.module.css';
import { crewglobe } from '../../../lib/crewglobe-brand.mjs';
import {siteCopy} from './site-copy.mjs';
import {globalOfferCopy} from './global-offer-copy.mjs';

const labels = {
 en:['Apps','Connected workflows','Early access','Sign in','A SETU Groups product','Privacy','Terms','Contact'],
 hi:['ऐप्स','जुड़े कार्यप्रवाह','प्रारंभिक पहुँच','साइन इन','SETU Groups का उत्पाद','गोपनीयता','शर्तें','संपर्क'],
 ka:['აპები','ინტეგრირებული პროცესები','ადრეული წვდომა','შესვლა','SETU Groups-ის პროდუქტი','კონფიდენციალურობა','პირობები','კონტაქტი'],
 ru:['Приложения','Интегрированные процессы','Ранний доступ','Войти','Продукт SETU Groups','Конфиденциальность','Условия','Контакты'],
};
export async function generateStaticParams() { return i18n.locales.map(locale=>({locale})); }
export default async function WorkLayout({ children, params }) {
 const { locale } = await params;
 if (!i18n.locales.includes(locale)) notFound();
 const t = labels[locale], c = chrome[locale], nav=[...siteCopy(locale).nav,globalOfferCopy(locale).whyNav];
 const groups = 'https://www.setugroups.com/'+locale;
 return <html lang={locale} suppressHydrationWarning>
  <head><script dangerouslySetInnerHTML={{__html:"(function(){var root=document.documentElement;try{var saved=localStorage.getItem('theme');root.dataset.theme=saved==='dark'||(saved!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}catch(_){}})();"}}/></head>
  <body><div className="siteShell">
   <StandaloneHeader locale={locale} brand={crewglobe.mark} nav={nav} labels={{skip:c.skip,navigation:c.navigation,language:c.language,theme:c.theme,menu:c.menu,signIn:t[3]}}/>
   <StandaloneNotice locale={locale}/>
   <main id="main-content" tabIndex={-1}>{children}</main>
   <footer className={styles.footer}>
    <div className={styles.bar}>
     <span>© {new Date().getFullYear()} · {t[4]}.</span>
     <nav aria-label={c.navigation}><a href={groups}>{'SETU Groups'}</a><a href={'/'+locale+'/features'}>{nav[0]}</a><a href={'/'+locale+'/pricing'}>{nav[1]}</a><a href={'/'+locale+'/cora'}>{nav[2]}</a><a href={'/'+locale+'/contact'}>{nav[3]}</a><a href={'/'+locale+'/why'}>{nav[4]}</a><a href={groups+'/privacy'}>{t[5]}</a><a href={groups+'/terms'}>{t[6]}</a></nav>
    </div>
    <StandaloneBrowserPolicy locale={locale}/>
   </footer>
  </div></body>
 </html>;
}
