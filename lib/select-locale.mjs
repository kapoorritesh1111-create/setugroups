export const languageCookie = 'setu-language';

export function selectLocale({ locales, defaultLocale, preference, country, accepted = '' }) {
  if (locales.includes(preference)) return preference;
  const geo = { GE: 'ka', RU: 'ru' }[country?.toUpperCase()];
  if (locales.includes(geo)) return geo;
  const ranked = accepted.split(',').map((part) => {
    const [tag, ...params] = part.trim().toLowerCase().split(';');
    const weight = params.find(param => param.trim().startsWith('q='));
    return { language: tag.split('-')[0], q: weight ? Number(weight.trim().slice(2)) : 1 };
  }).filter(entry => entry.q > 0 && entry.q <= 1).sort((a,b) => b.q-a.q);
  return ranked.find(entry => locales.includes(entry.language))?.language || defaultLocale;
}
