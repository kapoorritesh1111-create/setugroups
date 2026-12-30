import Image from 'next/image';
import {notFound} from 'next/navigation';
import {regionalStandaloneRequest as standaloneRequest,regionalStandaloneSignIn} from '../../../lib/crewglobe-brand.mjs';
import {workPages} from '../../../lib/work-route.mjs';
import {marketingCopy} from './marketing-copy.mjs';
import {siteCopy} from './site-copy.mjs';
import {storyCopy} from './story-copy.mjs';
import {coraCopy} from './cora-copy.mjs';
import {globalOfferCopy} from './global-offer-copy.mjs';
import {conversionCopy} from './conversion-copy.mjs';
import {plans} from './pricing-data.mjs';
import StarterPrice from './StarterPrice';
import styles from './product-pages.module.css';
const signIn=regionalStandaloneSignIn;
const connected='https://mail.setuflowcrm.com/client-login';
const groups='https://www.setugroups.com';
const iconNames=['mail','calendar','meet','drive','people','chat'];
function Arrow(){return <span aria-hidden="true">↗</span>;}
function CTA({href=standaloneRequest,children,secondary=false}){return <a className={secondary?styles.secondary:styles.primary} href={href}>{children}<Arrow/></a>;}
function Header({locale,page,title,body,eyebrow,children}){
 const t=siteCopy(locale),nav=[...t.nav,globalOfferCopy(locale).whyNav];
 return <div className={styles.hero} data-page={page}><div className={styles.wrap}>
  <nav className={styles.breadcrumb} aria-label={t.home}><a href={'/'+locale}>{t.home}</a><span aria-hidden="true">/</span><span aria-current="page">{nav[workPages.indexOf(page)]}</span></nav>
  <p className={styles.kicker}>{eyebrow||nav[workPages.indexOf(page)]}</p><h1>{title}</h1><p>{body}</p>{children&&<div className={styles.actions}>{children}</div>}
 </div></div>;
}
function Heading({title,body}){return <><h2>{title}</h2>{body&&<p className={styles.intro}>{body}</p>}</>;}
function CrmAddon({copy:t}){
 return <aside className={styles.crm}>
  <span className={styles.flowMark}><Image unoptimized src="/ecosystem/flow-mark.svg" width={76} height={76} alt="SETU Flow"/></span>
  <div><h2>{t.crmTitle}</h2><p>{t.crmBody}</p><div className={styles.actions}><CTA>{t.crmCta}</CTA><a className={styles.textLink} href={connected}>{t.crmExisting} <Arrow/></a></div></div>
 </aside>;
}
function FAQ({locale}){const t=marketingCopy(locale),story=storyCopy(locale);return <section className={styles.section} id="faq"><div className={styles.wrap}><Heading title={t.faqTitle}/><div className={styles.faqs}>{[story.soloFaq,...t.faqs].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>;}
function Features({locale}){
 const t=siteCopy(locale),m=marketingCopy(locale),story=storyCopy(locale),cora=coraCopy(locale);
 return <>
 <Header locale={locale} page="features" title={story.featuresTitle} body={story.featuresIntro}><CTA>{m.primary}</CTA><CTA href={'/'+locale+'/pricing'} secondary>{t.seePlans}</CTA></Header>
 <section className={styles.section}><div className={styles.wrap}><div className={styles.mailShowcase}>
  <div><Image unoptimized src="/ecosystem/workspace/mail.png" width={54} height={54} alt="" className={styles.icon}/><Heading title={t.featureDetails[0][0]} body={t.featureDetails[0][1]}/><span className={styles.badge}>{m.apps[0][3]}</span></div>
  <figure><a href="/ecosystem/workspace/mail-pilot-sample.png" target="_blank" rel="noreferrer"><Image unoptimized src="/ecosystem/workspace/mail-pilot-sample.png" width={1440} height={900} alt={story.mailCaption} className={styles.desktopSample}/><Image unoptimized src="/ecosystem/workspace/mail-mobile-sample.png" width={390} height={844} alt={story.mailCaption} className={styles.mobileSample}/></a><figcaption>{story.mailCaption}</figcaption></figure>
 </div><div className={styles.features}>
  {t.featureDetails.slice(1).map(([name,desc],index)=>{const i=index+1;return <article key={name} className={styles.feature}>
   <Image unoptimized src={`/ecosystem/workspace/${iconNames[i]}.png`} width={48} height={48} alt="" className={styles.icon}/>
   <div><span className={styles.badge}>{m.apps[i][3]}</span><h2>{name}</h2><p>{desc}</p></div>
  </article>})}
  </div><div className={styles.coraTile}><Image unoptimized src="/ecosystem/workspace/cora.svg" width={84} height={84} alt=""/><div><h2>{cora.title}</h2><p>{cora.body}</p><a className={styles.textLink} href={'/'+locale+'/cora'}>{t.meetCora} <Arrow/></a></div></div>
  </div></section>
 <section className={styles.sectionAlt}><div className={styles.wrap}><CrmAddon copy={t}/></div></section>
 <FAQ locale={locale}/>
 </>;
}
function Pricing({locale,georgian}){
 const t=siteCopy(locale),m=marketingCopy(locale),offer=globalOfferCopy(locale),conversion=conversionCopy(locale);
 return <>
 <Header locale={locale} page="pricing" title={offer.headline} body={offer.intro} eyebrow={offer.founding}><CTA>{m.primary}</CTA></Header>
 <section className={styles.section}><div className={styles.wrap}>
  <div className={styles.offerBar}><div><p className={styles.kicker}>{offer.founding}</p><h2>{offer.foundingBig}</h2></div></div>
  <StarterPrice copy={offer} conversion={conversion} georgian={georgian}/>
  <p className={styles.disclaimer}>{offer.terms}</p><p className={styles.soloNote}>{offer.limits}</p>
  <div className={styles.planCompare}><Heading title={conversion.compareTitle} body={conversion.compareIntro}/><p className={styles.swipeHint}>{conversion.swipeHint}</p><div className={styles.tableScroll} tabIndex={0} role="region" aria-label={conversion.comparison}><table className={styles.compareTable}><thead><tr><th scope="col">{conversion.comparison}</th>{offer.planNames.map(name=><th key={name} scope="col">{name}</th>)}</tr></thead><tbody><tr><th scope="row">{conversion.seatMin}</th>{plans.map(plan=><td key={plan.id}>{plan.min}</td>)}</tr><tr><th scope="row">{conversion.seatRec}</th>{plans.map(plan=><td key={plan.id}>{plan.recommended}</td>)}</tr><tr><th scope="row">{conversion.included}</th><td colSpan={3}>{offer.core}</td></tr><tr><th scope="row">{offer.storage}</th>{plans.map(plan=><td key={plan.id}>{plan.storage} GB</td>)}</tr><tr><th scope="row">{offer.cora}</th>{plans.map(plan=><td key={plan.id}>{plan.cora}</td>)}</tr><tr><th scope="row">{offer.transcript}</th>{plans.map(plan=><td key={plan.id}>{plan.transcript}</td>)}</tr><tr><th scope="row">{conversion.support}</th>{conversion.supportValues.map((label,i)=><td key={i}>{label}</td>)}</tr></tbody></table></div><div className={styles.volume}><span>{conversion.volume}</span><CTA>{m.primary}</CTA></div></div>
  <CrmAddon copy={t}/>
  <div className={styles.actions}><CTA secondary href={'/'+locale+'/why'}>{offer.whyNav}</CTA></div>
 </div></section><FAQ locale={locale}/></>;
}
function Why({locale}){
 const t=siteCopy(locale),m=marketingCopy(locale),o=globalOfferCopy(locale),story=storyCopy(locale),conversion=conversionCopy(locale);
 const icons=['mail','meet','drive','cora'];
 return <>
 <Header locale={locale} page="why" title={o.whyTitle} body={o.whyIntro}><CTA>{m.primary}</CTA><CTA href={'/'+locale+'/pricing'} secondary>{o.whySee}</CTA></Header>
 <section className={styles.section}><div className={styles.wrap}><Heading title={o.whyFlow}/><div className={styles.whySteps}>{o.whySteps.map(([title,body],i)=><article key={title}><span className={styles.stepNo}>{String(i+1).padStart(2,'0')}</span><Image unoptimized src={'/ecosystem/workspace/'+icons[i]+(i===3?'.svg':'.png')} width={48} height={48} alt=""/><h3>{title}</h3><p>{body}</p></article>)}</div>
 <div className={styles.mailShowcase}><div><Heading title={o.whyBenefits} body={o.whyNote}/><a href={'/'+locale+'/features'} className={styles.textLink}>{t.exploreFeatures} <Arrow/></a></div><figure><a href="/ecosystem/workspace/mail-pilot-sample.png" target="_blank" rel="noreferrer"><Image unoptimized src="/ecosystem/workspace/mail-pilot-sample.png" width={1440} height={900} alt={story.mailCaption}/></a><figcaption>{story.mailCaption}</figcaption></figure></div>
 <div className={styles.whyBenefits}>{o.benefits.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
 <section className={styles.sectionAlt}><div className={styles.wrap}><Heading title={conversion.trustTitle} body={conversion.trustBody}/><div className={`${styles.whyBenefits} ${styles.whyTrustGrid}`}>{conversion.trustItems.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
 <section className={styles.ctaBand}><div className={styles.wrap}><Heading title={o.whyCta} body={o.foundingBig}/><div className={styles.actions}><CTA>{m.primary}</CTA><CTA href={'/'+locale+'/pricing'} secondary>{o.whySee}</CTA></div></div></section></>;
}
function Cora({locale}){
 const t=siteCopy(locale),m=marketingCopy(locale),cora=coraCopy(locale);
 return <>
 <Header locale={locale} page="cora" title={cora.title} body={cora.body} eyebrow={cora.kicker}><CTA>{t.coraCta}</CTA></Header>
 <section className={styles.section}><div className={styles.wrap}>
  <div className={styles.coraShowcase}>
   <div><div className={styles.coraIdentityRow}><Image unoptimized src="/ecosystem/workspace/cora-spark-3d.webp" width={512} height={512} alt="" className={styles.coraCharacter}/><Image unoptimized src="/ecosystem/workspace/cora.svg" width={48} height={48} alt="Cora"/></div><Heading title={cora.detailTitle}/><p className={styles.safety}>{cora.note}</p><ol className={styles.coraWorkflow}>{cora.steps.map(([title,desc],i)=><li key={title}><span aria-hidden="true">{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></li>)}</ol></div>
   <figure><a href="/ecosystem/workspace/cora-pilot-sample.png" target="_blank" rel="noreferrer"><Image unoptimized src="/ecosystem/workspace/cora-pilot-sample.png" width={1440} height={900} alt={cora.caption} className={styles.desktopSample}/><Image unoptimized src="/ecosystem/workspace/cora-mobile-sample.png" width={390} height={844} alt={cora.caption} className={styles.mobileSample}/></a><figcaption>{cora.caption}</figcaption></figure>
  </div>
  <div className={styles.coraDetailList}>{cora.details.map(([name,desc])=><article key={name}><h3>{name}</h3><p>{desc}</p></article>)}</div>
 </div></section>
 <section className={styles.ctaBand}><div className={styles.wrap}><Heading title={globalOfferCopy(locale).foundingBig} body={globalOfferCopy(locale).intro}/><div className={styles.actions}><CTA>{m.primary}</CTA><CTA href={'/'+locale+'/pricing'} secondary>{t.seePlans}</CTA></div></div></section>
 </>;
}
function Contact({locale}){
 const t=siteCopy(locale),m=marketingCopy(locale),story=storyCopy(locale);
 const ctas=[[standaloneRequest,t.contactApply],[signIn,t.contactExisting],[groups+'/'+locale+'/contact',t.contactCompany]];
 return <>
 <Header locale={locale} page="contact" title={story.contactTitle} body={story.contactIntro}><CTA>{m.primary}</CTA><CTA href={'/'+locale+'/pricing'} secondary>{t.seePlans}</CTA></Header>
 <section className={styles.section}><div className={styles.wrap}>
  <div className={styles.contactLayout}>
   <div className={styles.contactPrimary}><h2>{t.contactCards[0][0]}</h2><p>{t.contactCards[0][1]}</p><p className={styles.soloNote}>{story.soloNote}</p><CTA href={ctas[0][0]}>{ctas[0][1]}</CTA></div>
   <div className={styles.contactSecondary}>{t.contactCards.slice(1).map(([name,desc],idx)=>{const i=idx+1;return <article key={name}><h3>{name}</h3><p>{desc}</p><a className={styles.textLink} href={ctas[i][0]}>{ctas[i][1]} <Arrow/></a>{i===1&&<a className={styles.textLink} href={connected}>{t.crmExisting} <Arrow/></a>}</article>})}</div>
  </div>
 </div></section>
 <FAQ locale={locale}/>
 </>;
}
export default async function ProductPages({params,georgian=false}){
 const {locale,page}=await params;
 if(!workPages.includes(page))notFound();
 return <div className={styles.page}>{page==='pricing'?<Pricing locale={locale} georgian={georgian}/>:page==='features'?<Features locale={locale}/>:page==='cora'?<Cora locale={locale}/>:page==='why'?<Why locale={locale}/>:<Contact locale={locale}/>}</div>;
}
