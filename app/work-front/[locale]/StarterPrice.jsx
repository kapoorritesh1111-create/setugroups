'use client';
import {useEffect,useState} from 'react';
import {currencies,currencyFromSearch,plans,formatPrice,validFx} from './pricing-data.mjs';
import {regionalStandaloneRequest} from '../../../lib/crewglobe-brand.mjs';
import styles from './product-pages.module.css';
function useDisplayCurrency(georgian){
 const fallback=georgian?'GEL':'USD';
 const [chosen,setChosen]=useState(fallback),[fx,setFx]=useState(null),[loaded,setLoaded]=useState(false);
 useEffect(()=>{
  let active=true;const controller=new AbortController();let suggested=fallback;
  const sync=()=>setChosen(currencyFromSearch(window.location.search,suggested));
  sync();window.addEventListener('pageshow',sync);window.addEventListener('popstate',sync);
  fetch('/api/crewglobe-fx',{signal:controller.signal,credentials:'omit'}).then(r=>r.json()).then(data=>{
   if(!active)return;if(!georgian&&currencies.includes(data.suggestedCurrency))suggested=data.suggestedCurrency;
   sync();setFx(validFx(data)?data:null);setLoaded(true);
  }).catch(()=>{if(active)setLoaded(true);});
  return()=>{active=false;controller.abort();window.removeEventListener('pageshow',sync);window.removeEventListener('popstate',sync);};
 },[fallback,georgian]);
 function change(event){const next=event.target.value;if(!currencies.includes(next))return;const url=new URL(window.location.href);url.searchParams.delete('market');url.searchParams.set('currency',next);window.history.replaceState(window.history.state,'',url);setChosen(next);}
 const currency=validFx(fx)?chosen:'USD';
 return {chosen,currency,fx,loaded,change};
}
function RateNote({state,copy}){return <p className={styles.disclaimer} aria-live="polite">{state.chosen!=='USD'&&(state.currency==='USD'?(state.loaded?copy.fxUnavailable:copy.fxLoading):<>{copy.fxDate} {state.fx.date} · <a href="https://nbg.gov.ge/en/monetary-policy/currency">NBG</a>. </>)} {copy.currencyNote}</p>;}
export default function StarterPrice({copy,conversion,georgian=false,compact=false}){
 const state=useDisplayCurrency(georgian);
 const {currency,fx,chosen,change}=state;
 const [seats,setSeats]=useState(5);
 return <div>
  {!compact&&<div className={styles.pricingControls}><div><h2>{conversion.calcTitle}</h2><p>{conversion.calcIntro}</p></div><div className={styles.calculatorInputs}><div><label htmlFor="paid-seats">{conversion.seatLabel}</label><select id="paid-seats" value={seats} onChange={e=>{const n=Number(e.target.value);if(conversion.seatOptions.includes(n))setSeats(n);}}>{conversion.seatOptions.map(n=><option key={n} value={n}>{n}</option>)}</select></div><div><label htmlFor="currency-display">{copy.currencyLabel}</label><select id="currency-display" value={chosen} onChange={change}>{currencies.map(code=><option key={code} value={code}>{code}</option>)}</select></div></div></div>}
  <div className={compact?styles.compactPrices:styles.plans} aria-live="polite">
   {plans.map((plan,i)=><article key={plan.id} className={`${compact?styles.compactPrice:styles.plan} ${!compact&&i===1?styles.featured:''}`}>
    {!compact&&<span className={styles.planTag}>{copy.tags[i]}</span>}<h2>{copy.planNames[i]}</h2>
    {!compact&&<p>{copy.descriptions[i]}</p>}
    <div className={styles.starterPrice}><p className={styles.launchPeriod}>{copy.launchPeriod}</p><div className={styles.price}><strong>{formatPrice(plan.launch,currency,fx)}</strong><span>{copy.perUser}</span></div><p className={styles.renewal}>{copy.regularAfter}: <b>{formatPrice(plan.regular,currency,fx)}</b></p>{currency!=='USD'&&<p className={styles.renewal}>USD ${plan.launch} → ${plan.regular}</p>}</div>
    {!compact&&<><div className={styles.teamTotal} data-plan={plan.id} data-seats={seats}><p>{conversion.monthlyTotal} · {seats}</p>{seats>=plan.min?<><strong data-testid="founding-total">{formatPrice(plan.launch*seats,currency,fx)}</strong><span>{conversion.foundingTotal}</span><p>{conversion.renewalTotal}: <b data-testid="renewal-total">{formatPrice(plan.regular*seats,currency,fx)}</b></p></>:<p className={styles.minMessage}>{conversion.minimumRequired}: {plan.min}</p>}</div><p className={styles.seatNote}>{copy.minimum}: {plan.min} · {copy.recommended}: {plan.recommended}</p><p className={styles.planAllowance}>{copy.allowance}</p><ul>{[copy.core,`${plan.storage} GB · ${copy.storage}`,`${plan.cora} · ${copy.cora}`,`${plan.transcript} · ${copy.transcript}`,copy.extras[i]].map(item=><li key={item}><span aria-hidden="true">•</span>{item}</li>)}</ul><a className={styles.primary} href={regionalStandaloneRequest}>{copy.cta[i]} <span aria-hidden="true">↗</span></a></>}
   </article>)}
  </div>{!compact&&<p className={styles.disclaimer}>{conversion.teamNote}</p>}<RateNote state={state} copy={copy}/>
 </div>;
}
