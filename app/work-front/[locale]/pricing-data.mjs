// Ritesh approved these exact founding-customer Starter rates on December 28, 2026.
// Separate billing market from display language. No rates for other plans/add-ons yet.
export const foundingOffer=Object.freeze({percent:25,months:6});
export const starterMarkets=Object.freeze([
 Object.freeze({key:'ge',currency:'GEL',regular:12,launch:9}),
 Object.freeze({key:'eu',currency:'EUR',regular:4,launch:3}),
 Object.freeze({key:'in',currency:'INR',regular:200,launch:150}),
 Object.freeze({key:'ae',currency:'AED',regular:16,launch:12}),
]);
export function rateLabel(market,which){
 const value=market[which];
 return market.currency==='EUR'?'€'+value:market.currency==='INR'?'₹'+value:market.currency+' '+value;
}
export function marketFromSearch(search,fallback='ge'){
 const key=new URLSearchParams(search).get('market');
 return starterMarkets.some(entry=>entry.key===key)?key:fallback;
}

// Display only: the approved original prices and billing currency remain unchanged.
// NBG official indicative rates checked 2026-12-28: https://nbg.gov.ge/en/monetary-policy/currency
const lariPerUnit=Object.freeze({GEL:1,EUR:2.7631,INR:2.7660/100,AED:7.0411/10,USD:2.5862});
export function displayMarkets(georgian){
 return georgian?starterMarkets.filter(m=>m.key==='ge'):starterMarkets.map(m=>Object.freeze({...m,currency:'USD',regular:m.regular*lariPerUnit[m.currency]/lariPerUnit.USD,launch:m.launch*lariPerUnit[m.currency]/lariPerUnit.USD,indicative:true}));
}
export function displayRate(market,which){return market.currency==='USD'?'≈ $'+market[which].toFixed(2):rateLabel(market,which);}
