import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n-config';
import { languageCookie, selectLocale } from './lib/select-locale.mjs';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (i18n.locales.some(locale => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) return;
  const locale = selectLocale({
    ...i18n,
    preference: request.cookies.get(languageCookie)?.value,
    country: process.env.VERCEL === '1' ? request.headers.get('x-vercel-ip-country') : undefined,
    accepted: request.headers.get('accept-language') || ''
  });
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  const response = NextResponse.redirect(url);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Accept-Language, Cookie, X-Vercel-IP-Country');
  return response;
}
export const config = { matcher: ['/((?!api(?:/|$)|_next|.*\\..*).*)'] };
