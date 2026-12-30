import {normalizeNbgRates,currencyForCountry} from '../../work-front/[locale]/pricing-data.mjs';
// Country is display-only and is never sent to NBG. Keep the per-request response private;
// the upstream FX response itself is shared by Next's server-side hourly data cache.
export async function GET(request){
 const suggestedCurrency=process.env.VERCEL==='1'?currencyForCountry(request.headers.get('x-vercel-ip-country')):'USD';
 const headers={'Cache-Control':'private, no-store'};
 try{
  const response=await fetch('https://nbg.gov.ge/gw/api/ct/monetarypolicy/currencies/en/json',{next:{revalidate:3600},signal:globalThis.AbortSignal.timeout(6000),headers:{Accept:'application/json'}});
  if(!response.ok)throw new Error('FX unavailable');
  const fx=normalizeNbgRates(await response.json());
  if(!fx)throw new Error('FX invalid');
  return Response.json({...fx,suggestedCurrency},{headers});
 }catch{return Response.json({date:null,rates:null,suggestedCurrency},{status:503,headers});}
}
