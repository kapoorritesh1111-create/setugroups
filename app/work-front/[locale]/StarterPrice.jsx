'use client';
import {useState} from 'react';
import {starterMarkets,rateLabel} from './pricing-data.mjs';
import styles from './product-pages.module.css';
export default function StarterPrice({copy}){
 const [marketKey,setMarketKey]=useState('ge');
 const market=starterMarkets.find(entry=>entry.key===marketKey)||starterMarkets[0];
 return <div className={styles.starterPrice}>
  <label htmlFor="billing-market">{copy.marketLabel}</label>
  <select id="billing-market" value={market.key} onChange={event=>setMarketKey(event.target.value)}>
   {starterMarkets.map((entry,i)=><option key={entry.key} value={entry.key}>{copy.marketNames[i]} · {entry.currency}</option>)}
  </select>
  <div aria-live="polite">
   <p className={styles.launchPeriod}>{copy.launchPeriod}</p>
   <div className={styles.price}><strong>{rateLabel(market,'launch')}</strong><span>{copy.perUser}</span></div>
   <p className={styles.renewal}>{copy.regularAfter}: <b>{rateLabel(market,'regular')}</b> · {copy.perUser}</p>
  </div>
 </div>;
}
