import { StandalonePage, interiorMetadata } from '../../(sections)/components/InteriorPages';
import { standalone } from '../../../data/interior.mjs';
import { cookieCopy } from '../../../lib/cookie-policy.mjs';
import { ResetCookieNotice } from '../../(sections)/components/CookieNotice';
import s from '../../(sections)/styles/cookies.module.css';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return interiorMetadata(locale, '/privacy', standalone['privacy']);
}

export default async function Page({ params }) {
  const { locale } = await params;
  const copy = cookieCopy[locale] || cookieCopy.en;
  return <>
    <StandalonePage locale={locale} name="privacy" />
    <section className={s.policy} id="cookies" aria-labelledby="cookie-policy-heading">
      <h2 id="cookie-policy-heading">{copy.title}</h2><p>{copy.intro}</p>
      <h3>{copy.storage}</h3>
      <dl>{copy.items.map(([key,description]) => <div key={key}><dt><code>{key}</code></dt><dd>{description}</dd></div>)}</dl>
      <h3>{copy.providersTitle}</h3><p>{copy.providers} <a href="https://vercel.com/legal/privacy-policy">Vercel</a>.</p>
      <h3>{copy.choicesTitle}</h3><p>{copy.choices} <a href="mailto:hello@setugroups.com">hello@setugroups.com</a>.</p>
      <ResetCookieNotice locale={locale} />
    </section>
  </>;
}
