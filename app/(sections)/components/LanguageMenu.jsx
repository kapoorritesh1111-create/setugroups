'use client';
import {useEffect,useRef} from 'react';
import {i18n,localeName} from '../../../i18n-config';
import {languageCookie} from '../../../lib/select-locale.mjs';
import styles from '../styles/header.module.css';

export default function LanguageMenu({locale,path,label}) {
 const root=useRef(null), trigger=useRef(null);
 const suffix=path.replace(/^\/(en|hi|ka|ru)(?=\/|$)/,'');
 useEffect(()=>{
  function closeOutside(e){if(root.current?.open&&!root.current.contains(e.target))root.current.open=false;}
  document.addEventListener('pointerdown',closeOutside);
  return ()=>document.removeEventListener('pointerdown',closeOutside);
 },[]);
 function keepChoice(event, language) {
  try{document.cookie=`${languageCookie}=${language}; Path=/; Max-Age=31536000; SameSite=Lax${window.location.protocol==='https:'?'; Secure':''}`;}catch{/* Locale URLs still work without cookies. */}
  event.currentTarget.href=`/${language}${suffix}${window.location.search}${window.location.hash}`;
 }
 return <details className={styles.langMenu} ref={root} onKeyDown={(event)=>{
  if(event.key==='Escape'&&root.current?.open){root.current.open=false;trigger.current?.focus();}
 }}>
  <summary ref={trigger} className={styles.langTrigger} title={label} aria-label={`${locale.toUpperCase()}: ${label}`}>
   <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7.6" stroke="currentColor" strokeWidth="1.25"/><ellipse cx="10" cy="10" rx="3.6" ry="7.6" stroke="currentColor" strokeWidth="1.25"/><path d="M2.5 10h15" stroke="currentColor" strokeWidth="1.25"/></svg>
   <span>{locale.toUpperCase()}</span><svg aria-hidden="true" width="10" height="7" viewBox="0 0 10 7"><path d="m1.5 2 3.5 3.5L8.5 2" stroke="currentColor" strokeWidth="1.2" fill="none"/></svg>
  </summary>
  <ul className={styles.langList} aria-label={label}>
   {i18n.locales.map(language=><li key={language}>
    <a href={`/${language}${suffix}`} hrefLang={language} lang={language} aria-current={language===locale?'page':undefined} onClick={event=>keepChoice(event,language)}>{localeName[language]}</a>
   </li>)}
  </ul>
 </details>;
}
