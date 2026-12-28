'use client';
import {useEffect,useState} from 'react';
import {starterMarkets,rateLabel,marketFromSearch} from './pricing-data.mjs';
import styles from './product-pages.module.css';
export default function StarterPrice({copy}){
 const [marketKey,setMarketKey]=useState('ge');
 // Persist only the non-personal billing-market code in the current pricing URL.
 // The URL remains authoritative after browser Back, reload, and bfcache restores.
 useEffect(()=>{
  const sync=()=>setMarketKey(marketFromSearch(window.location.search));
  sync();
  window.addEventListener('pageshow',sync);
  window.addEventListener('popstate',sync);
  return ()=>{
   window.removeEventListener('pageshow',sync);
   window.removeEventListener('popstate',sync);
  };
 },[]);
 function chooseMarket(event){
  const key=event.target.value;
  if(!starterMarkets.some(entry=>entry.key===key))return;
  const url=new URL(window.location.href);
  url.searchParams.set('market',key);
  window.history.replaceState(window.history.state,'',url);
  setMarketKey(key);
 }
 const market=starterMarkets.find(entry=>entry.key===marketKey)||starterMarkets[0];
 return <div className={styles.starterPrice}>
  <label htmlFor="billing-market">{copy.marketLabel}</label>
  <select id="billing-market" value={market.key} onChange={chooseMarket}>
   {starterMarkets.map((entry,i)=><option key={entry.key} value={entry.key}>{copy.marketNames[i]} · {entry.currency}</option>)}
  </select>
  <div aria-live="polite">
   <p className={styles.launchPeriod}>{copy.launchPeriod}</p>
   <div className={styles.price}><strong>{rateLabel(market,'launch')}</strong><span>{copy.perUser}</span></div>
   <p className={styles.renewal}>{copy.regularAfter}: <b>{rateLabel(market,'regular')}</b> · {copy.perUser}</p>
  </div>
 </div>;
}
