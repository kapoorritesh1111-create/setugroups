'use client';
import { useState, useEffect } from 'react';
import { cookieCopy, NOTICE_KEY, noticeExpiry, noticeSeen } from '../../../lib/cookie-policy.mjs';
import s from '../styles/cookies.module.css';

const updateEvent = 'setu:cookie-notice-reset';

export function CookieNotice({locale}) {
  const copy = cookieCopy[locale] || cookieCopy.en;
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try { setOpen(!noticeSeen(window.localStorage.getItem(NOTICE_KEY))); } catch {setOpen(true);}
    const reopen = () => setOpen(true);
    window.addEventListener(updateEvent, reopen);
    return () => window.removeEventListener(updateEvent, reopen);
  }, []);
  function dismiss() {
    try {window.localStorage.setItem(NOTICE_KEY, String(noticeExpiry()));} catch { /* page remains usable */ }
    setOpen(false);
  }
  if (!open) return null;
  return <aside className={s.banner} aria-label={copy.title}>
    <h2>{copy.title}</h2>
    <p>{copy.short}</p>
    <div className={s.actions}><a href={`/${locale}/privacy#cookies`}>{copy.link}</a><button type="button" onClick={dismiss}>{copy.dismiss}</button></div>
  </aside>;
}

export function ResetCookieNotice({locale}) {
  const copy = cookieCopy[locale] || cookieCopy.en;
  const [status, setStatus] = useState('');
  return <div className={s.reset}>
    <button type="button" onClick={() => {
      try {window.localStorage.removeItem(NOTICE_KEY);} catch { /* page remains usable */ }
      window.dispatchEvent(new window.Event(updateEvent));
      setStatus(copy.resetDone);
    }}>{copy.reset}</button>
    <span role="status">{status}</span>
  </div>;
}
