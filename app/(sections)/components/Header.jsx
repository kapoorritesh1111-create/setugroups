'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import ThemeToggle from './ThemeToggle';
import LanguageMenu from './LanguageMenu';
import chrome from './site-chrome.mjs';
import s from '../styles/header.module.css';

export function Brand({locale}) {
 return <Link className={s.brand} href={`/${locale}`} >
  <img src="/story/setu-bridge-mark.webp" alt="" width="43" height="29" />
  <span>SETU <small>GROUPS</small></span>
 </Link>;
}

export default function Header({locale='en'}) {
 const path=usePathname()||`/${locale}`;
 const t=chrome[locale]||chrome.en;
 const paths=['/products','/expertise','/industries','/company'];
 const [open,setOpen]=useState(false);
 const button=useRef(null);
 useEffect(()=>{setOpen(false);},[path]);
 useEffect(()=>{
  if(!open)return;
  const onKey=(event)=>{if(event.key==='Escape'){setOpen(false);button.current?.focus();}};
  window.addEventListener('keydown',onKey);
  return()=>window.removeEventListener('keydown',onKey);
 },[open]);
 return <header className={s.header}>
  <a className={s.skip} href="#main-content">{t.skip}</a>
  <div className={s.nav}>
   <Brand locale={locale}/>
   <nav id="main-navigation" aria-label={t.navigation} className={s.navigation} data-open={open}>
    {paths.map((suffix,i)=>{const href=`/${locale}${suffix}`;return <Link key={href} href={href} aria-current={path===href?'page':undefined} onClick={()=>setOpen(false)}>{t.nav[i]}</Link>;})}
    <Link href={`/${locale}/contact`} className={s.mobileContact} onClick={()=>setOpen(false)}>{t.partner}</Link>
   </nav>
   <div className={s.tools}>
    <LanguageMenu locale={locale} path={path} label={t.language} />
    <ThemeToggle label={t.theme} />
    <Link className={s.contact} href={`/${locale}/contact`}>{t.partner} <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></Link>
    <button ref={button} type="button" aria-expanded={open} aria-controls="main-navigation" className={s.menu} aria-label={t.menu} onClick={()=>setOpen(!open)}>
     {open?<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6"/></svg>:<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6"/></svg>}
    </button>
   </div>
  </div>
 </header>;
}
