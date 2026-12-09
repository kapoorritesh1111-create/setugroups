'use client';
import {useEffect,useState} from 'react';
import s from '../styles/header.module.css';

export default function ThemeToggle({label='Dark mode'}) {
 const [dark,setDark]=useState(false);
 useEffect(()=>{
  const system=window.matchMedia('(prefers-color-scheme: dark)');
  function read(){
   let saved;
   try{saved=localStorage.getItem('theme');}catch{/* Theme still works when storage is blocked. */}
   const next=saved==='dark'||(saved!=='light'&&system.matches);
   document.documentElement.dataset.theme=next?'dark':'light';setDark(next);
  }
  read();system.addEventListener('change',read);
  return()=>system.removeEventListener('change',read);
 },[]);
 function toggle(){
  const next=dark?'light':'dark';document.documentElement.dataset.theme=next;setDark(!dark);
  try{localStorage.setItem('theme',next);}catch{/* Theme still works when storage is blocked. */}
 }
 return <button className={s.theme} type="button" aria-pressed={dark} aria-label={label} title={label} onClick={toggle}>
  {dark?<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M15.9 13.1A6.8 6.8 0 0 1 6.9 4a6.4 6.4 0 1 0 9 9Z" stroke="currentColor" fill="none" strokeWidth="1.4"/></svg>:<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.3" stroke="currentColor" fill="none" strokeWidth="1.4"/><path d="M10 1.5V4m0 12v2.5M1.5 10H4m12 0h2.5M3.9 3.9l1.8 1.8m8.6 8.6 1.8 1.8M16.1 3.9l-1.8 1.8m-8.6 8.6-1.8 1.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>}
 </button>;
}
