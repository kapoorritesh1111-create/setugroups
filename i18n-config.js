export const i18n = {
  locales: ['en', 'hi', 'ka', 'ru'],
  defaultLocale: 'en'
};

export const localeName = {en:'English', hi:'हिन्दी', ka:'ქართული', ru:'Русский'};
export const localeTag = {en:'en_US', hi:'hi_IN', ka:'ka_GE', ru:'ru_RU'};

export function languageAlternates(pathname, base = '') {
  return {
    ...Object.fromEntries(i18n.locales.map(locale => [locale, `${base}/${locale}${pathname}`])),
    'x-default': `${base}/${i18n.defaultLocale}${pathname}`
  };
}
