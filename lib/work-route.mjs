import {crewglobe,regionalStandaloneRequest,regionalStandaloneSignIn} from './crewglobe-brand.mjs';
export const workHost = 'crewglobe.com';
export const groupHost = 'www.setugroups.com';
const aliases = new Set(['www.crewglobe.com','work.setugroups.com']);
const geHost = 'crewglobe.ge';
const geHosts = new Set([geHost,'www.crewglobe.ge']);
const publicAssets = new Set([crewglobe.mark,crewglobe.emblem,crewglobe.favicon,'/ecosystem/flow-mark.svg','/ecosystem/workspace/cora.svg','/ecosystem/workspace/cora-pilot-sample.png','/ecosystem/workspace/cora-mobile-sample.png','/ecosystem/workspace/cora-spark-3d.webp','/ecosystem/workspace/mail-pilot-sample.png','/ecosystem/workspace/mail-mobile-sample.png',...['mail','calendar','meet','drive','people','chat','guru'].map(name=>`/ecosystem/workspace/${name}.png`)]);
export function isGeorgianPublicAsset(pathname) {
 if (publicAssets.has(pathname)) return true;
 try {
  const decoded=decodeURIComponent(pathname);
  return /^\/_next\/static\/[A-Za-z0-9._()/[\]-]+$/.test(decoded) && !decoded.split('/').some(segment=>segment==='..'||segment==='.');
 } catch { return false; }
}
export function isGeorgianHost(host) { return geHosts.has(host.toLowerCase().split(':')[0]); }
export const workPages=Object.freeze(['features','pricing','cora','contact','why']);
const marketingPages=new Set(workPages.map(page=>'/'+page));
const legacy = new Set(['/work','/workspace','/crewglobe','/products/setu-workspace','/products/setu-work','/products/crewglobe']);
export function regionalAppAccessRoute(host,pathname){
 const h=String(host).toLowerCase();
 const app=geHosts.has(h)?'app.crewglobe.ge':h===workHost||aliases.has(h)?'app.crewglobe.com':null;
 if(!app)return null;
 const path=pathname===regionalStandaloneRequest?'/work-request':pathname===regionalStandaloneSignIn?'/client-login':null;
 return path?{action:'redirect',host:app,path,stripQuery:true}:null;
}
export function workRoute(host, pathname, locale, locales) {
  const appAccess=regionalAppAccessRoute(host,pathname);
  if(appAccess)return appAccess;
  const hostname = host.toLowerCase().split(':')[0];
  const isWork = hostname === workHost;
  const isAlias = aliases.has(hostname);
  const parts = pathname.split('/').filter(Boolean);
  if (isGeorgianHost(host)) {
    // Interim Georgian marketing host: serve the same public landing page locally.
    // Keep arbitrary paths, auth/recovery tokens and query strings out of redirects.
    if (isGeorgianPublicAsset(pathname)) return null;
    const hasLocale=locales.includes(parts[0]);
    const selected=hasLocale?parts[0]:'ka';
    const suffix='/'+parts.slice(hasLocale?1:0).join('/');
    const metadata=new Set(['/favicon.ico','/sitemap.xml','/robots.txt']);
    if (metadata.has(pathname)) {
      if (hostname!==geHost) return {action:'redirect',host:geHost,path:pathname,stripQuery:true};
      return {action:'rewrite',path:pathname==='/favicon.ico'?crewglobe.favicon:'/work-front/ge-'+pathname.slice(1),stripQuery:true};
    }
    if (['/privacy','/terms'].includes(suffix)) return {action:'redirect',host:groupHost,path:'/'+selected+suffix,stripQuery:true};
    if (hostname===geHost && hasLocale && (suffix==='/'||marketingPages.has(suffix)) && pathname==='/'+selected+(suffix==='/'?'':suffix)) return {action:'rewrite',path:'/work-front/'+selected+'/ge'+(suffix==='/'?'':suffix),stripQuery:true};
    const path=suffix==='/'||legacy.has(suffix)?'/'+selected:marketingPages.has(suffix)?'/'+selected+suffix:'/ka';
    return {action:'redirect',host:geHost,path,stripQuery:true};
  }
  if (!isWork && !isAlias) return null;
  if (pathname === '/favicon.ico') {
    return isAlias ? {action:'redirect',host:workHost,path:pathname} : {action:'rewrite',path:crewglobe.favicon};
  }
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt') {
    return isAlias ? {action:'redirect',host:workHost,path:pathname} : {action:'rewrite',path:'/work-front'+pathname};
  }
  const hasLocale = locales.includes(parts[0]);
  const selected = hasLocale ? parts[0] : locale;
  const suffix = parts.slice(hasLocale ? 1 : 0).join('/');
  if (marketingPages.has('/'+suffix)){
    if(isAlias||!hasLocale||pathname!=='/'+selected+'/'+suffix)return {action:'redirect',host:workHost,path:'/'+selected+'/'+suffix};
    return {action:'rewrite',path:'/work-front/'+selected+'/'+suffix};
  }
  if (!suffix || legacy.has('/' + suffix)) {
    if (isAlias || !hasLocale || suffix) return {action:'redirect',host:workHost,path:'/'+selected};
    return {action:'rewrite',path:'/work-front/'+selected};
  }
  return {action:'redirect',host:groupHost,path:'/'+selected+'/'+suffix};
}
