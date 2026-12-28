import '../../globals.css';
import { notFound } from 'next/navigation';
import { i18n } from '../../../i18n-config';
import ThemeToggle from '../../(sections)/components/ThemeToggle';
import LanguageMenu from '../../(sections)/components/LanguageMenu';
import { CookieNotice } from '../../(sections)/components/CookieNotice';
import chrome from '../../(sections)/components/site-chrome.mjs';
import styles from './layout.module.css';
import { crewglobe } from '../../../lib/crewglobe-brand.mjs';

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
 const t = labels[locale], c = chrome[locale];
 const groups = 'https://www.setugroups.com/'+locale;
 return <html lang={locale} suppressHydrationWarning>
  <head><script dangerouslySetInnerHTML={{__html:"(function(){var root=document.documentElement;try{var saved=localStorage.getItem('theme');root.dataset.theme=saved==='dark'||(saved!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}catch(_){}})();"}}/></head>
  <body><div className="siteShell">
   <header className={styles.header}>
    <a className={styles.skip} href="#main-content">{c.skip}</a>
    <div className={styles.bar}>
     <a className={styles.brand} href={'/'+locale}><img src={crewglobe.mark} width="38" height="38" alt="" /><span className={styles.wordmark}><span>CrewGlobe</span><small>by SETU Groups</small></span></a>
     <nav className={styles.nav} aria-label={c.navigation}>
      <a href="#apps">{t[0]}</a><a href="#connections">{t[1]}</a><a href="#early-access">{t[2]}</a>
     </nav>
     <div className={styles.tools}>
      <LanguageMenu locale={locale} path={'/'+locale} label={c.language}/>
      <ThemeToggle label={c.theme}/>
      <a className={styles.signin} href="https://mail.setugroups.com/client-login">{t[3]}</a>
     </div>
    </div>
   </header>
   <main id="main-content" tabIndex={-1}>{children}</main>
   <footer className={styles.footer}>
    <div className={styles.bar}>
     <span>© {new Date().getFullYear()} · {t[4]}.</span>
     <nav aria-label={c.navigation}><a href={groups}>{'SETU Groups'}</a><a href={groups+'/contact'}>{t[7]}</a><a href={groups+'/privacy'}>{t[5]}</a><a href={groups+'/terms'}>{t[6]}</a></nav>
    </div>
   </footer>
   <CookieNotice locale={locale}/>
  </div></body>
 </html>;
}
