// A single USD catalog; local currencies are estimates only, never regional prices.
export const foundingOffer=Object.freeze({months:6});
export const plans=Object.freeze([
 Object.freeze({id:'starter',regular:4,launch:3,min:1,recommended:'1–5',storage:5,cora:30,transcript:30}),
 Object.freeze({id:'team',regular:6,launch:5,min:2,recommended:'2–25',storage:15,cora:100,transcript:120}),
 Object.freeze({id:'business',regular:10,launch:8,min:5,recommended:'5+',storage:30,cora:250,transcript:240}),
]);
export const currencies=Object.freeze(['USD','GEL','INR','EUR','AED']);
const marketCurrency=Object.freeze({ge:'GEL',in:'INR',eu:'EUR',ae:'AED',us:'USD'});
export function currencyFromSearch(search,fallback='USD'){
 const query=new URLSearchParams(search);const currency=query.get('currency');
 if(currencies.includes(currency))return currency;
 return Object.hasOwn(marketCurrency,query.get('market'))?marketCurrency[query.get('market')]:fallback;
}
export function normalizeNbgRates(payload,now=Date.now()){
 if(!Array.isArray(payload)||!payload.length)return null;
 const source=payload[0]; const date=String(source?.date||'').slice(0,10);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Array.isArray(source.currencies))return null;
 const timestamp=Date.parse(date+'T00:00:00Z');
 if(!Number.isFinite(timestamp)||timestamp>now+86400000||timestamp<now-7*86400000)return null;
 const rates={GEL:1};
 for(const code of currencies.filter(c=>c!=='GEL')){
  const rows=source.currencies.filter(row=>row?.code===code);
  if(rows.length!==1)return null;
  const row=rows[0];
  if(typeof row.rate!=='number'||typeof row.quantity!=='number'||!Number.isFinite(row.rate)||!Number.isFinite(row.quantity)||row.rate<=0||row.quantity<=0||String(row.validFromDate).slice(0,10)!==date)return null;
  rates[code]=row.rate/row.quantity;
 }
 return {date,rates};
}
export function validFx(fx,now=Date.now()){
 if(!fx||!/^\d{4}-\d{2}-\d{2}$/.test(fx.date)||!fx.rates)return false;
 const date=Date.parse(fx.date+'T00:00:00Z');
 return Number.isFinite(date)&&date<=now+86400000&&date>=now-7*86400000&&fx.rates.GEL===1&&currencies.every(c=>typeof fx.rates[c]==='number'&&Number.isFinite(fx.rates[c])&&fx.rates[c]>0);
}
export function priceAmount(usd,currency,fx){return currency!=='USD'&&currencies.includes(currency)&&validFx(fx)?usd*fx.rates.USD/fx.rates[currency]:usd;}
export function formatPrice(usd,currency,fx){
 const actual=currencies.includes(currency)&&validFx(fx)?currency:'USD';
 const value=priceAmount(usd,actual,fx);
 if(actual==='USD')return '$'+usd.toFixed(usd%1?2:0);
 return '≈ '+new Intl.NumberFormat('en',{style:'currency',currency:actual,currencyDisplay:actual==='EUR'||actual==='INR'?'symbol':'code',minimumFractionDigits:2,maximumFractionDigits:2}).format(value);
}
const euroCountries=new Set('AT BE HR CY EE FI FR DE GR IE IT LV LT LU MT NL PT SK SI ES BG AD MC SM VA ME XK'.split(' '));
export function currencyForCountry(country){
 const code=String(country||'').toUpperCase();
 return code==='GE'?'GEL':code==='IN'?'INR':code==='AE'?'AED':euroCountries.has(code)?'EUR':'USD';
}
