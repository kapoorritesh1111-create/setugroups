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
export function marketFromSearch(search){
 const key=new URLSearchParams(search).get('market');
 return starterMarkets.some(entry=>entry.key===key)?key:'ge';
}
