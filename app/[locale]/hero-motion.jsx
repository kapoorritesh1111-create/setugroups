'use client';

import { useEffect, useState } from 'react';
import s from './home.module.css';
import { crewglobe } from '../../lib/crewglobe-brand.mjs';

const scenes = [
 { name: 'SETU Groups', src: '/story/setu-universe-office-track-v3-1672.webp', brand: true },
 { name: 'SETU Flow', src: '/hero/flow-markets.webp' },
 { name: 'CrewGlobe', src: crewglobe.emblem, width:crewglobe.emblemWidth, height:crewglobe.emblemHeight },
 { name: 'SETU Track', src: '/ecosystem/track-workspace-v3.webp' },
 { name: 'Finaveli', src: '/ecosystem/finaveli.webp' },
 { name: 'SETU Trade · Roohted', src: '/hero/trade-roohted.webp' },
];

const local = {
 en: { play: 'Play motion', pause: 'Pause motion', captions: ['The SETU ecosystem', 'Market activity and follow-ups', 'One place to work together', 'Project time and approvals', 'From workspace to invoice PDF', 'Packaging artwork and export planning'] },
 hi: { play: 'एनिमेशन चलाएँ', pause: 'एनिमेशन रोकें', captions: ['SETU का उत्पाद परिवार', 'बाज़ार की गतिविधियाँ और फ़ॉलो-अप', 'मिलकर काम करने की एक जगह', 'प्रोजेक्ट का समय और स्वीकृतियाँ', 'वर्कस्पेस से चालान PDF तक', 'पैकेजिंग डिज़ाइन और निर्यात योजना'] },
 ka: { play: 'ანიმაციის ჩართვა', pause: 'ანიმაციის შეჩერება', captions: ['SETU-ს ეკოსისტემა', 'ბაზრის აქტივობა და შემდგომი ნაბიჯები', 'ერთი სივრცე ერთად მუშაობისთვის', 'პროექტზე დახარჯული დრო და დამტკიცება', 'სამუშაო სივრციდან ინვოისის PDF-მდე', 'შეფუთვის დიზაინი და ექსპორტის დაგეგმვა'] },
 ru: { play: 'Включить анимацию', pause: 'Приостановить анимацию', captions: ['Экосистема SETU', 'Активность на рынках и последующие действия', 'Одно пространство для совместной работы', 'Учёт времени по проектам и согласование', 'От рабочего пространства до счёта в PDF', 'Дизайн упаковки и планирование экспорта'] },
};

export default function HeroMotion({ locale }) {
 const [active, setActive] = useState(0);
 const [playing, setPlaying] = useState(false);
 const [visible, setVisible] = useState(false);
 const [enhanced, setEnhanced] = useState(false);
 const { play, pause, captions } = local[locale] || local.en;

 useEffect(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const sync = () => { setPlaying(!preference.matches); if (preference.matches) setActive(0); };
  const syncVisibility = () => setVisible(!document.hidden);
  sync(); syncVisibility(); setEnhanced(true);
  preference.addEventListener('change', sync);
  document.addEventListener('visibilitychange', syncVisibility);
  return () => { preference.removeEventListener('change', sync); document.removeEventListener('visibilitychange', syncVisibility); };
 }, []);

 useEffect(() => {
  if (!playing || !visible) return undefined;
  const id = window.setInterval(() => setActive((index) => (index + 1) % scenes.length), 3650);
  return () => window.clearInterval(id);
 }, [playing, visible]);

 return <div className={s.heroMotion} data-hero-motion="groups" data-motion-state={playing ? 'playing' : 'paused'}>
  <div className={s.heroMotionStage} aria-hidden="true">
   {scenes.map((scene, i) => <div key={scene.src} className={s.heroMotionScene} data-active={i === active} data-brand={!!scene.brand}>
    {/* Images are decorative; the localized homepage copy remains the accessible equivalent. */}
    <img src={scene.src} width={scene.width ?? (scene.brand ? 1672 : 1240)} height={scene.height ?? (scene.brand ? 941 : 760)} alt="" fetchPriority={i === 0 ? 'high' : 'low'} loading="eager" decoding="async" />
   </div>)}
  </div>
  <div className={s.heroMotionFooter}>
   <div className={s.heroMotionCaption} aria-hidden="true">{scenes[active].name}<span>{captions[active]}</span></div>
   {enhanced && <button type="button" className={s.heroMotionButton} onClick={() => setPlaying((value) => !value)} aria-label={playing ? pause : play}>
    {playing ? <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4v8m5-8v8"/></svg> : <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 6 4-6 4z"/></svg>}
   </button>}
  </div>
 </div>;
}
