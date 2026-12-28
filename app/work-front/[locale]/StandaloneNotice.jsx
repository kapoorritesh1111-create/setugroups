'use client';
import {useEffect,useRef,useState} from 'react';
import {cookieCopy,NOTICE_KEY,noticeSeen,noticeExpiry} from '../../../lib/cookie-policy.mjs';
import s from './standalone-notice.module.css';
const text={
 en:{short:'We remember your language and theme, not for ads or analytics.',details:'Browser storage on this site',policy:'CrewGlobe uses the browser storage below on this public marketing site. The separate CrewGlobe app and linked services use their own notices.',reopen:'Show this notice again'},
 ka:{short:'ენასა და თემას ვიმახსოვრებთ არა რეკლამისთვის ან ანალიტიკისთვის.',details:'ბრაუზერის მეხსიერება ამ საიტზე',policy:'CrewGlobe-ის საჯარო მარკეტინგული საიტი იყენებს ქვემოთ ჩამოთვლილ ბრაუზერის მეხსიერებას. CrewGlobe-ის აპსა და დაკავშირებულ სერვისებს საკუთარი წესები აქვთ.',reopen:'შეტყობინების ხელახლა ჩვენება'},
 hi:{short:'भाषा और थीम याद रखते हैं, विज्ञापन या विश्लेषण के लिए नहीं।',details:'इस साइट का ब्राउज़र स्टोरेज',policy:'CrewGlobe की सार्वजनिक मार्केटिंग साइट नीचे दिए गए ब्राउज़र स्टोरेज का उपयोग करती है। अलग CrewGlobe ऐप और लिंक की गई सेवाओं की अपनी सूचनाएँ हैं।',reopen:'यह सूचना फिर दिखाएँ'},
 ru:{short:'Запоминаем язык и тему, не для рекламы или аналитики.',details:'Данные браузера на этом сайте',policy:'Публичный маркетинговый сайт CrewGlobe использует описанные ниже данные браузера. У отдельного приложения CrewGlobe и связанных сервисов свои уведомления.',reopen:'Показать уведомление снова'},
};
const openPolicy='crewglobe:browser-storage-open';
const resetNotice='crewglobe:notice-reset';
export function StandaloneNotice({locale}){
 const copy=cookieCopy[locale]||cookieCopy.en,t=text[locale]||text.en;
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  try{setOpen(!noticeSeen(localStorage.getItem(NOTICE_KEY)));}catch{setOpen(true);}
  const reset=()=>setOpen(true);
  window.addEventListener(resetNotice,reset);
  return()=>window.removeEventListener(resetNotice,reset);
 },[]);
 function dismiss(event){
  try{localStorage.setItem(NOTICE_KEY,String(noticeExpiry()));}catch{ /* readable without storage */ }
  const focused=document.activeElement===event.currentTarget;
  setOpen(false);
  if(focused)requestAnimationFrame(()=>document.getElementById('main-content')?.focus({preventScroll:true}));
 }
 if(!open)return null;
 return <aside className={s.notice} aria-label={copy.title}>
  <div className={s.noticeInner}><p>{t.short}</p><div className={s.actions}><a href="#browser-storage" onClick={()=>window.dispatchEvent(new window.Event(openPolicy))}>{copy.link}</a><button type="button" onClick={dismiss}>{copy.dismiss}</button></div></div>
 </aside>;
}
export function StandaloneBrowserPolicy({locale}){
 const copy=cookieCopy[locale]||cookieCopy.en,t=text[locale]||text.en;
 const details=useRef(null);
 const [status,setStatus]=useState('');
 useEffect(()=>{
  const show=()=>{if(details.current)details.current.open=true;};
  window.addEventListener(openPolicy,show);
  if(window.location.hash==='#browser-storage')show();
  return()=>window.removeEventListener(openPolicy,show);
 },[]);
 return <details id="browser-storage" className={s.policy} ref={details}>
  <summary>{t.details}</summary>
  <div className={s.policyInner}>
   <p>{t.policy}</p>
   <dl>{copy.items.map(([key,description])=><div key={key}><dt>{key}</dt><dd>{description}</dd></div>)}</dl>
   <h3>{copy.providersTitle}</h3><p>{copy.providers}</p>
   <h3>{copy.choicesTitle}</h3><p>{copy.choices} <a href={`https://www.setugroups.com/${locale}/contact`}>SETU Groups LLC</a></p>
   <button type="button" onClick={()=>{
    try{localStorage.removeItem(NOTICE_KEY);}catch{ /* readable without storage */ }
    window.dispatchEvent(new window.Event(resetNotice));setStatus(copy.resetDone);
   }}>{t.reopen}</button><span role="status">{status}</span>
  </div>
 </details>;
}
