'use client';
import {useState} from 'react';
import Image from 'next/image';
import styles from './standalone-marketing.module.css';
export default function ProductTour({copy,brand,mailCaption,coraCaption,icons}){
 const [selected,setSelected]=useState('mail');
 const isMail=selected==='mail';
 return <figure className={styles.stage}>
  <div className={styles.productFrame}>
   <div className={styles.productTop}><Image unoptimized src={brand} width={30} height={30} alt=""/><strong>CrewGlobe</strong>
    <div className={styles.tourSwitch} role="group" aria-label={copy.tourTitle}>
     <button type="button" aria-pressed={isMail} onClick={()=>setSelected('mail')}>{copy.tourMail}</button>
     <button type="button" aria-pressed={!isMail} onClick={()=>setSelected('cora')}>{copy.tourCora}</button>
    </div>
   </div>
   {isMail?<a href="/ecosystem/workspace/mail-pilot-sample.png" target="_blank" rel="noreferrer"><Image unoptimized src="/ecosystem/workspace/mail-pilot-sample.png" width={1440} height={900} alt={mailCaption} priority className={`${styles.mailSample} ${styles.desktopSample}`}/><Image unoptimized src="/ecosystem/workspace/mail-mobile-sample.png" width={390} height={844} alt={mailCaption} className={`${styles.mailSample} ${styles.mobileSample}`}/></a>:<a href="/ecosystem/workspace/cora-pilot-sample.png" target="_blank" rel="noreferrer" className={styles.tourCoraImage}><Image unoptimized src="/ecosystem/workspace/cora-pilot-sample.png" width={1440} height={900} alt={coraCaption} className={`${styles.mailSample} ${styles.desktopSample}`}/><Image unoptimized src="/ecosystem/workspace/cora-mobile-sample.png" width={390} height={844} alt={coraCaption} className={`${styles.mailSample} ${styles.mobileSample}`}/></a>}
   <div className={styles.dock} aria-hidden="true">{icons.map(({id,label})=><div key={id}><Image unoptimized src={'/ecosystem/workspace/'+id+(id==='cora'?'.svg':'.png')} width={28} height={28} alt="" className={styles.icon}/><span>{label}</span></div>)}</div>
  </div>
  <figcaption className={styles.stageCaption} aria-live="polite">{isMail?mailCaption:coraCaption}</figcaption>
 </figure>;
}
