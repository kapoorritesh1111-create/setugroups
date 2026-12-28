import Link from 'next/link';
import { crewglobe } from '../../../lib/crewglobe-brand.mjs';
import { languageAlternates, localeTag } from '../../../i18n-config';
import { getPage, groups, indexes, labels, standalone, tr } from '../../../data/interior.mjs';
import styles from '../styles/interior.module.css';
import SetuGuruFeature from './SetuGuruFeature';
import SetuFlowClientProof from './SetuFlowClientProof';
import CompanyUniverse from './CompanyUniverse';
import FounderStory from './FounderStory';
import CompanyEvidence from './CompanyEvidence';

const finaveliOpen={en:'Open Finaveli',hi:'Finaveli खोलें',ka:'გახსენით Finaveli',ru:'Открыть Finaveli'};

const siteOrigin = 'https://www.setugroups.com';

export function interiorMetadata(locale, pathname, entry) {
  const title = `${tr(locale, entry.title)} | SETU Groups`;
  const description = tr(locale, entry.description);
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${pathname}`,
      languages: languageAlternates(pathname),
    },
    openGraph: {
      title,
      description,
      url: `/${locale}${pathname}`,
      type: 'website',
      siteName: 'SETU Groups',
      locale: localeTag[locale] ?? localeTag.en,
      alternateLocale: Object.entries(localeTag).filter(([lang]) => lang !== locale).map(([, value]) => value),
      images: [{ url: '/og-image.png', alt: 'SETU Groups' }],
    },
  };
}

function JsonLd({ value }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replace(/</g, '\\u003c') }} />;
}

function Arrow() {
  return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4m-6 0h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function ContactLink({ locale, walkthrough = false, pilot = false }) {
  const text = pilot ? labels.pilot : walkthrough ? labels.walkthrough : labels.discuss;
  return <Link className={styles.cta} href={`/${locale}/contact`}>{tr(locale, text)} <Arrow /></Link>;
}

function Breadcrumb({ locale, path, entry }) {
  const segments = path.split('/').filter(Boolean);
  const parent = segments.length > 1 ? indexes[segments[0]] : null;
  const items = [
    { label: tr(locale, labels.home), href: `/${locale}` },
    ...(parent ? [{ label: tr(locale, parent.title), href: `/${locale}/${segments[0]}` }] : []),
    { label: tr(locale, entry.title), href: `/${locale}${path}` },
  ];
  return (
    <>
      <nav aria-label={tr(locale, labels.breadcrumb)} className={styles.crumb}>
        <ol>{items.map(({ href, label }, i) => (
          <li key={href}>{i === items.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}</li>
        ))}</ol>
      </nav>
      <JsonLd value={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map(({ href, label }, i) => ({
          '@type': 'ListItem', position: i + 1, name: label, item: `${siteOrigin}${href}`,
        })),
      }} />
    </>
  );
}

function ProductImage({ locale, entry, hero = false }) {
  return (
    <img
      src={entry.image}
      width={entry.width}
      height={entry.height}
      alt={tr(locale, entry.alt)}
      loading={hero ? 'eager' : 'lazy'}
      decoding="async"
      className={hero ? undefined : styles.cardPhoto}
    />
  );
}

function Hero({ locale, path, entry, actions, finaveli, children }) {
  return (
    <section className={styles.hero} lang={locale}>
      <div className={styles.wrap}>
        <Breadcrumb locale={locale} path={path} entry={entry} />
        <div className={`${styles.heroBody} ${entry.image ? styles.heroWithImage : ''}`}>
          <div>
            {finaveli && (
              <span className={styles.finaveliMark}><img src="/ecosystem/finaveli-icon-3d.webp" width="42" height="42" alt="" /><img src="/ecosystem/finaveli-wordmark.webp" className={styles.finaveliWordmark} width="132" height="27" alt="Finaveli" /></span>
            )}
            {entry.mark && <div className={styles.productMark}><img src={entry.mark} alt="" width="40" height="40" />{tr(locale, entry.title)}</div>}
            <p className={styles.eyebrow}>{tr(locale, entry.eyebrow ?? entry.title)}</p>
            <h1 className={styles.h1}>{tr(locale, entry.heading)}</h1>
            <p className={styles.description}>{tr(locale, entry.description)}</p>
            {actions && <div className={styles.actions}>{actions}</div>}
            {finaveli && <a className={styles.endorsement} href="https://setugroups.com">{tr(locale, labels.endorsement)}</a>}
          </div>
          {entry.image && <figure className={styles.heroPhoto}><ProductImage locale={locale} entry={entry} hero /></figure>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function RelatedLinks({ locale, paths }) {
  if (!paths?.length) return null;
  return (
    <section className={styles.band} lang={locale} aria-labelledby="related-resources">
      <div className={styles.wrap}>
        <h2 className={styles.h2} id="related-resources">{tr(locale, labels.related)}</h2>
        <ul className={styles.related}>
          {paths.map((href) => (
            <li key={href}>
              <Link className={styles.relatedLink} href={`/${locale}${href}`}>
                {tr(locale, getPage(href)?.title)} <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function DetailPanel({ locale, title, body, items, id, email }) {
  return (
    <section id={id} className={styles.panel}>
      <h2 className={styles.h2}>{tr(locale, title)}</h2>
      {body && <p>{tr(locale, body)}</p>}
      {items && <ul>{items.map((item) => <li key={item[0]}>{tr(locale, item)}</li>)}</ul>}
      {email && <a className={styles.email} href="mailto:hello@setugroups.com">hello@setugroups.com</a>}
    </section>
  );
}

export function CatalogPage({ locale, name }) {
  const path = `/${name}`;
  const index = indexes[name];
  return (
    <>
      <Hero locale={locale} path={path} entry={index} />
      <section className={styles.band} lang={locale} aria-labelledby="catalog-title">
        <div className={styles.wrap}>
          <h2 className={styles.srOnly} id="catalog-title">{tr(locale, index.title)}</h2>
          <div className={styles.catalog}>
            {Object.entries(groups[name]).map(([slug, entry]) => (
              <article key={slug} className={`${styles.card} ${['setu-flow', 'setu-workspace'].includes(slug) ? styles.featured : ''} ${slug === 'setu-workspace' ? styles.workspaceCard : ''}`}>
                <Link href={slug==='setu-workspace'?`${crewglobe.origin}/${locale}`:`/${locale}${path}/${slug}`} className={styles.cardLink}>
                  <div className={styles.cardContent}>
                    {entry.eyebrow && <p className={styles.cardMeta}>{tr(locale, entry.eyebrow)}</p>}
                    <h3 className={styles.cardName}>{entry.mark && <img className={styles.cardProductMark} src={entry.mark} alt="" width="28" height="28" />}{tr(locale, entry.title)}</h3>
                    <p className={styles.cardDescription}>{tr(locale, entry.description)}</p>
                    <span className={styles.cardMore}>{tr(locale, labels.learn)} <Arrow /></span>
                  </div>
                  {entry.image && <ProductImage locale={locale} entry={entry} />}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function DetailPage({ locale, group, slug, entry }) {
  const path = `/${group}/${slug}`;
  const isProduct = group === 'products';
  const isFinaveli = slug === 'finaveli';
  const isFlow = isProduct && slug === 'setu-flow';
  const type = isProduct ? 'SoftwareApplication' : group === 'expertise' ? 'Service' : null;
  return (
    <>
      <Hero locale={locale} path={path} entry={entry} finaveli={isFinaveli} actions={
        <>
          {isFinaveli && <a className={styles.cta} href={new URL(['ka','ru'].includes(locale)?locale:'',entry.external).href}>{finaveliOpen[locale]||finaveliOpen.en} <Arrow /></a>}
          {isFinaveli ? <Link className={styles.quiet} href={`/${locale}/contact`}>{tr(locale,labels.pilot)} <Arrow /></Link> : <ContactLink locale={locale} walkthrough={isProduct} />}
          {!isFinaveli && entry.external && <a className={styles.quiet} href={entry.external}>{tr(locale, labels.productSites)} <Arrow /></a>}
        </>
      } />
      {type && <JsonLd value={{
        '@context': 'https://schema.org',
        '@type': type,
        name: tr(locale, entry.title),
        description: tr(locale, entry.description),
        url: `${siteOrigin}/${locale}${path}`,
        ...(isProduct
          ? { applicationCategory: 'BusinessApplication', operatingSystem: 'Web browser', publisher: { '@type': 'Organization', name: 'SETU Groups LLC' } }
          : { provider: { '@type': 'Organization', name: 'SETU Groups LLC' }, serviceType: tr(locale, entry.title) }),
      }} />}
      {isFlow && <SetuFlowClientProof locale={locale} />}
      <div className={styles.band} lang={locale}>
        <div className={`${styles.wrap} ${isFlow ? styles.flowFeatures : styles.split}`}>
          {isProduct ? (
            <>
              <DetailPanel locale={locale} title={labels.includes} items={entry.features} />
              {!isFlow && <DetailPanel locale={locale} title={labels.outcomes} items={entry.outcomes} />}
            </>
          ) : (
            <>
              <DetailPanel locale={locale} title={labels.challenges} body={entry.challenges} />
              <DetailPanel locale={locale} title={labels.approach} body={entry.approach} />
              <DetailPanel locale={locale} title={labels.outcomes} body={entry.outcomes} />
              {entry.engagement && <DetailPanel locale={locale} title={labels.engagement} body={entry.engagement} />}
            </>
          )}
        </div>
      </div>
      {isFlow && <SetuGuruFeature locale={locale} />}
      {isFlow && <FounderStory locale={locale} flow />}
      <RelatedLinks locale={locale} paths={entry.related} />
    </>
  );
}

export function StandalonePage({ locale, name }) {
  const entry = standalone[name];
  const showCta = !['privacy', 'terms', 'newsroom'].includes(name);
  return (
    <>
      <Hero locale={locale} path={`/${name}`} entry={entry} actions={showCta ? <ContactLink locale={locale} /> : null}>
        {name === 'company' && <CompanyUniverse locale={locale} />}
      </Hero>
      {name === 'company' && <CompanyEvidence locale={locale} />}
      {name === 'company' && <FounderStory locale={locale} />}
      {!!entry.sections.length && (
        <div className={styles.band} lang={locale}>
          <div className={`${styles.wrap} ${styles.split}`}>
            {entry.sections.map((section) => <DetailPanel key={section.id} locale={locale} {...section} />)}
          </div>
        </div>
      )}
      <RelatedLinks locale={locale} paths={entry.related} />
    </>
  );
}
