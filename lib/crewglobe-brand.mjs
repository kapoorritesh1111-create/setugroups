// Approved CrewGlobe B icon and transparent marketing emblem. Stable
// legacy asset paths retain links and the separate app-specific icon family.
export const crewglobe = Object.freeze({
 name:'CrewGlobe',
 endorsement:'by SETU Groups',
 origin:'https://crewglobe.com',
 mark:'/ecosystem/workspace/workspace-icon.webp',
 emblem:'/ecosystem/workspace/emblem.webp',
 emblemWidth:1254,
 emblemHeight:1254,
 favicon:'/ecosystem/workspace/crewglobe-favicon.ico',
});
const intake='https://www.setuflowcrm.com/work-request';
const allowedLocales=new Set(['en','hi','ka','ru']);
export function accessRequestHref(locale, configured) {
 // Only activate the exact standalone request route after its live verification.
 // Default to the existing corporate contact page; never use CRM registration.
 if(configured===intake) return intake;
 return 'https://www.setugroups.com/'+(allowedLocales.has(locale)?locale:'en')+'/contact';
}

// Live verified standalone early-access request route (no account creation).
// No query params, provider or CRM registration route may substitute it.
export const standaloneRequest='https://app.crewglobe.ge/work-request';

// Standalone intake is separate from the CRM-hosted marketing legacy route.
// Only switch the CTA when the exact .ge request form is authorized and verified.
export function standaloneAccessRequestHref(locale,configured) {
 if(configured==='https://app.crewglobe.ge/work-request')return configured;
 return 'https://www.setugroups.com/'+(allowedLocales.has(locale)?locale:'en')+'/contact';
}

// Public regional links use exact marketing-host redirects; no dynamic request data.
export const regionalStandaloneRequest='/request-access';
export const regionalStandaloneSignIn='/sign-in';
