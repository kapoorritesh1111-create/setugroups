'use client';
import {useEffect,useRef,useState} from 'react';
import LanguageMenu from '../../(sections)/components/LanguageMenu';
import ThemeToggle from '../../(sections)/components/ThemeToggle';
import styles from './layout.module.css';
import {regionalStandaloneSignIn} from '../../../lib/crewglobe-brand.mjs';

export default function StandaloneHeader({locale,brand,nav,labels}){
 const [open,setOpen]=useState(false), [page,setPage]=useState('');
 const header=useRef(null), trigger=useRef(null);
 const links=['features','pricing','cora','contact','why'];
 const order=[0,1,2,4,3];
 useEffect(()=>{const current=window.location.pathname.split('/').filter(Boolean)[1];setPage(links.includes(current)?current:'');},[]);
 useEffect(()=>{
  const outside=(event)=>{if(open&&!header.current?.contains(event.target))setOpen(false);};
  const escape=(event)=>{if(event.key==='Escape'&&open&&!event.defaultPrevented){
   // Language menu has its own Escape behavior; close it before the main menu.
   if(event.target instanceof window.Element&&event.target.closest('details[open]'))return;
   setOpen(false);trigger.current?.focus();
  }};
  const viewport=window.matchMedia('(max-width: 1150px)');
  const resize=()=>{if(!viewport.matches)setOpen(false);};
  document.addEventListener('pointerdown',outside);
  document.addEventListener('keydown',escape,true);
  viewport.addEventListener('change',resize);
  return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape,true);viewport.removeEventListener('change',resize);};
 },[open]);
 return <header ref={header} className={styles.header}>
  <a className={styles.skip} href="#main-content">{labels.skip}</a>
  <div className={styles.bar}>
   <a className={styles.brand} href={'/'+locale}><img src={brand} width="38" height="38" alt=""/><span className={styles.wordmark}><span>CrewGlobe</span><small>by SETU Groups</small></span></a>
   <button className={styles.menuToggle} type="button" aria-controls="crewglobe-navigation" aria-expanded={open} aria-label={labels.menu} ref={trigger} onClick={()=>setOpen(v=>!v)}>
    {open?<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>:<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>}
   </button>
   <div id="crewglobe-navigation" data-open={open} className={styles.panel}>
    <nav className={styles.nav} aria-label={labels.navigation}>{order.map(i=>{const id=links[i];return <a key={id} href={'/'+locale+'/'+id} aria-current={page===id?'page':undefined} onClick={()=>setOpen(false)}>{nav[i]}</a>})}</nav>
    <div className={styles.tools}>
     <LanguageMenu locale={locale} path={'/'+locale+(page?'/'+page:'')} label={labels.language}/>
     <ThemeToggle label={labels.theme}/>
    </div>
   </div>
   <a className={styles.signin} href={regionalStandaloneSignIn}>{labels.signIn}</a>
  </div>
 </header>;
}
