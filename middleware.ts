import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { i18n } from './i18n-config';

function getLocale(request: NextRequest) {
  const accepted = (request.headers.get('accept-language') || '').split(',')
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(';');
      const quality = params.find(param => param.trim().startsWith('q='));
      return { locale: tag.split('-')[0], q: quality ? Number(quality.trim().slice(2)) : 1 };
    })
    .filter((entry) => entry.q > 0 && entry.q <= 1)
    .sort((a, b) => b.q - a.q);
  return accepted.find((entry) => i18n.locales.includes(entry.locale))?.locale || i18n.defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (i18n.locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) return;
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${getLocale(request)}` : `/${getLocale(request)}${pathname}`;
  const response=NextResponse.redirect(url);
  response.headers.set('Vary', 'Accept-Language');
  return response;
}

export const config = { matcher: ['/((?!api(?:/|$)|_next|.*\\..*).*)'] };
