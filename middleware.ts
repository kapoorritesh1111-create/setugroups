import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n-config';
import { languageCookie, selectLocale } from './lib/select-locale.mjs';
import { isGeorgianHost, isGeorgianPublicAsset, regionalAppAccessRoute, workRoute } from './lib/work-route.mjs';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host=request.headers.get('host') || request.nextUrl.host;
  const geMarketing=isGeorgianHost(host);
  if((geMarketing||regionalAppAccessRoute(host,pathname)) && !['GET','HEAD'].includes(request.method)) {
    return new NextResponse(null,{status:405,headers:{Allow:'GET, HEAD','Cache-Control':'no-store'}});
  }
  if (geMarketing && (isGeorgianPublicAsset(pathname)||pathname==='/api/crewglobe-fx')) return;
  // A rewrite can be evaluated again on the internal Next server.
  // These public pages already have canonical Work URLs and no protected data.
  if (!geMarketing && (pathname === '/work-front' || pathname.startsWith('/work-front/'))) return;
  const locale = selectLocale({
    ...i18n,
    preference: request.cookies.get(languageCookie)?.value,
    country: process.env.VERCEL === '1' ? request.headers.get('x-vercel-ip-country') : undefined,
    accepted: request.headers.get('accept-language') || ''
  });
  const route = workRoute(host, pathname, locale, i18n.locales);
  if (route) {
    const url = request.nextUrl.clone();
    url.pathname = route.path;
    if (route.action === 'rewrite') {
      if (route.stripQuery) url.search = '';
      return NextResponse.rewrite(url);
    }
    // Only allow fixed domains from the route policy, never arbitrary Host input.
    const target = new URL(route.path, 'https://' + route.host);
    if (!route.stripQuery) target.search = request.nextUrl.search;
    const response = NextResponse.redirect(target);
    response.headers.set('Cache-Control', 'private, no-store');
    response.headers.set('Vary', 'Accept-Language, Cookie, X-Vercel-IP-Country');
    return response;
  }
  if (pathname === '/sitemap.xml' || pathname === '/robots.txt' || pathname === '/favicon.ico') return;
  if (i18n.locales.some(locale => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) return;
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Accept-Language, Cookie, X-Vercel-IP-Country');
  return response;
}
export const config = { matcher: [
  {source:'/:path*',has:[{type:'host',value:'crewglobe\\.ge'}]},
  {source:'/:path*',has:[{type:'host',value:'www\\.crewglobe\\.ge'}]},
  '/sitemap.xml','/robots.txt','/favicon.ico','/((?!api(?:/|$)|_next|.*\\..*).*)'
] };
