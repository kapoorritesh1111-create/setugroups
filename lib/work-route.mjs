import {crewglobe} from './crewglobe-brand.mjs';
export const workHost = 'crewglobe.com';
export const groupHost = 'www.setugroups.com';
const aliases = new Set(['www.crewglobe.com','work.setugroups.com']);
const geHosts = new Set(['crewglobe.ge','www.crewglobe.ge']);
export function isGeorgianHost(host) { return geHosts.has(host.toLowerCase().split(':')[0]); }
const legacy = new Set(['/work','/workspace','/crewglobe','/products/setu-workspace','/products/setu-work','/products/crewglobe']);
export function workRoute(host, pathname, locale, locales) {
  const hostname = host.toLowerCase().split(':')[0];
  const isWork = hostname === workHost;
  const isAlias = aliases.has(hostname);
  const parts = pathname.split('/').filter(Boolean);
  if (isGeorgianHost(host)) {
    // Georgian marketing alias only. Do not relay unrelated paths, query
    // strings, invite/recovery tokens, or CRM routes to the canonical site.
    const hasLocale=locales.includes(parts[0]);
    const selected=hasLocale?parts[0]:'ka';
    const suffix='/'+parts.slice(hasLocale?1:0).join('/');
    const localizedPublic=new Set(['/contact','/privacy','/terms']);
    const metadata=new Set(['/favicon.ico','/sitemap.xml','/robots.txt']);
    const path=metadata.has(pathname)?pathname:(suffix==='/'||legacy.has(suffix)?'/'+selected:localizedPublic.has(suffix)?'/'+selected+suffix:'/ka');
    return {action:'redirect',host:workHost,path,stripQuery:true};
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
  if (!suffix || legacy.has('/' + suffix)) {
    if (isAlias || !hasLocale || suffix) return {action:'redirect',host:workHost,path:'/'+selected};
    return {action:'rewrite',path:'/work-front/'+selected};
  }
  return {action:'redirect',host:groupHost,path:'/'+selected+'/'+suffix};
}
