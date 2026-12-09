'use client';
import { useState } from 'react';
import styles from './ContactCTA.module.css';

const messages = {
 en: ['Copy email', 'Email address copied', 'Could not copy. Select and copy the address above.'],
 hi: ['ईमेल पता कॉपी करें', 'ईमेल पता कॉपी हो गया', 'कॉपी नहीं हो सका। ऊपर का पता चुनकर कॉपी करें।'],
 ka: ['ელფოსტის კოპირება', 'ელფოსტის მისამართი დაკოპირდა', 'კოპირება ვერ მოხერხდა. მონიშნეთ და დააკოპირეთ მისამართი ზემოთ.'],
 ru: ['Скопировать адрес', 'Адрес скопирован', 'Не удалось скопировать. Выделите и скопируйте адрес выше.'],
};
export default function CopyEmail({locale, email}) {
 const [message,setMessage]=useState('');
 const [label,done,failed]=messages[locale]||messages.en;
 async function copy() {
   try { await window.navigator.clipboard.writeText(email); setMessage(done); }
   catch { setMessage(failed); }
 }
 return <div className={styles.copyBox}>
  <button className={styles.copyButton} type="button" onClick={copy}>{label}</button>
  <span className={styles.copyStatus} role="status">{message}</span>
 </div>;
}
