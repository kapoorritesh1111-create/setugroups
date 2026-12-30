import Image from 'next/image';
import { crewglobe, regionalStandaloneRequest as standaloneRequest, regionalStandaloneSignIn } from '../../../lib/crewglobe-brand.mjs';
import { marketingCopy } from './marketing-copy.mjs';
import {siteCopy} from './site-copy.mjs';
import {storyCopy} from './story-copy.mjs';
import {coraCopy} from './cora-copy.mjs';
import {globalOfferCopy} from './global-offer-copy.mjs';
import StarterPrice from './StarterPrice';
import ProductTour from './ProductTour';
import {conversionCopy} from './conversion-copy.mjs';
import {workPages} from '../../../lib/work-route.mjs';
import styles from './standalone-marketing.module.css';

const pilotLogin=regionalStandaloneSignIn;
const flowLogin='https://mail.setuflowcrm.com/client-login';
const appIcons=['mail','calendar','meet','drive','people','chat'];
const locales=['en','hi','ka','ru'];
function AppIcon({name,size=56}) {
 return <Image unoptimized src={name==='cora'?'/ecosystem/workspace/cora.svg':`/ecosystem/workspace/${name}.png`} width={size} height={size} alt="" className={styles.icon}/>;
}
function Arrow(){return <span aria-hidden="true">↗</span>;}
function Button({href,children,secondary=false}){return <a href={href} className={secondary?styles.secondary:styles.primary}><span className={styles.buttonLabel}>{children}</span><Arrow/></a>;}
function Headline({tag,title,body}){return <>{tag&&<p className={styles.kicker}>{tag}</p>}<h2>{title}</h2>{body&&<p className={styles.intro}>{body}</p>}</>;}
export function standaloneMetadata(locale,origin,page) {
 const t=marketingCopy(locale),site=siteCopy(locale),story=storyCopy(locale);
 const suffix=workPages.includes(page)?'/'+page:'';
 const offer=globalOfferCopy(locale);
 const title=suffix?[...site.nav,offer.whyNav][workPages.indexOf(page)]+' | CrewGlobe':story.title;
 const description=suffix?(page==='cora'?coraCopy(locale).body:page==='why'?offer.whyIntro:page==='pricing'?offer.intro:story[({features:'featuresIntro',contact:'contactIntro'})[page]]):story.description;
 const canonical=origin+'/'+locale+suffix;
 return {
  title,description,metadataBase:new URL(origin),
  alternates:{canonical,languages:{...Object.fromEntries(locales.map(l=>[l,origin+'/'+l+suffix])),'x-default':origin+(origin.endsWith('.ge')?'/ka':'/en')+suffix}},
  icons:{icon:crewglobe.favicon},openGraph:{type:'website',siteName:'CrewGlobe',title,description,url:canonical,images:[{url:origin+crewglobe.emblem,width:crewglobe.emblemWidth,height:crewglobe.emblemHeight,alt:'CrewGlobe'}]},
  twitter:{card:'summary_large_image',title,description,images:[origin+crewglobe.emblem]},
 };
}
export default async function StandaloneMarketing({params,origin}){
 const {locale}=await params, t=marketingCopy(locale),site=siteCopy(locale),story=storyCopy(locale),cora=coraCopy(locale);
 const georgian=origin==='https://crewglobe.ge', offer=globalOfferCopy(locale),conversion=conversionCopy(locale);
 const intake=standaloneRequest;
 const pageLink=(page)=>'/'+locale+'/'+page;
 return <div className={styles.page}>
 <section className={styles.hero}>
  <div className={`${styles.wrap} ${styles.heroGrid}`}>
   <div className={styles.heroCopy}>
    <p className={styles.eyebrow}>{conversion.eyebrow}</p>
    <h1>{conversion.hero[0]}<span>{conversion.hero[1]}</span></h1>
    <p className={styles.heroIntro}>{conversion.heroBody}</p>
    <div className={styles.actions}><Button href={intake}>{t.primary}</Button><Button href={pageLink('pricing')} secondary>{site.seePlans}</Button></div>
    <a href={pageLink('pricing')} className={styles.heroOffer}>{offer.foundingBig} <Arrow/></a>
    <ul className={styles.heroTrust}>{conversion.trust.map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
   </div>
   <ProductTour copy={conversion} brand={crewglobe.mark} mailCaption={story.mailCaption} coraCaption={cora.caption} icons={[...appIcons,'cora'].map((id,i)=>({id,label:id==='cora'?'Cora':t.apps[i][0]}))}/>
  </div>
 </section>
 <section className={styles.launchStrip} aria-label={offer.founding}><div className={styles.wrap}>
  <div className={styles.launchLead}><strong>{offer.founding}</strong><p>{offer.foundingBig}</p></div>
  <div className={styles.launchPricing}><StarterPrice copy={offer} conversion={conversion} georgian={georgian} compact/></div>
  <a href={pageLink('pricing')} className={styles.launchLink}>{site.seePlans} <Arrow/></a>
 </div></section>
 <section id="workspace" tabIndex={-1} className={styles.section}><span id="apps" aria-hidden="true"/>
  <div className={`${styles.wrap} ${styles.workspaceOverview}`}>
   <div><Headline title={conversion.suiteTitle} body={conversion.suiteBody}/><div className={styles.workspaceLinks}><a className={styles.textLink} href={pageLink('features')}>{site.exploreFeatures} <Arrow/></a><a className={styles.textLink} href={pageLink('why')}>{offer.whyNav} <Arrow/></a></div></div>
   <ul className={styles.cards}>{t.apps.map(([name],i)=><li key={name} className={styles.appCard}>
    <AppIcon name={appIcons[i]} size={52}/><div className={styles.appSummary}><div><h3>{name}</h3></div><p>{conversion.appDescriptions[i]}</p></div>
   </li>)}</ul>
  </div>
 </section>
 <section className={styles.daySection}><div className={styles.wrap}><div className={styles.dayHeading}><Headline title={conversion.dayTitle} body={conversion.dayBody}/><a className={styles.textLink} href={pageLink('why')}>{conversion.dayLink} <Arrow/></a></div><div className={styles.dayFlow}>{['mail','meet','drive','cora'].map((id,i)=><article key={id}><AppIcon name={id} size={45}/><span className={styles.dayNum}>{String(i+1).padStart(2,'0')}</span><h3>{offer.whySteps[i][0]}</h3><p>{offer.whySteps[i][1]}</p></article>)}</div></div></section>
 <section id="cora" tabIndex={-1} className={styles.cora}>
  <div className={styles.wrap}>
   <div className={styles.coraGrid}>
    <div>
     <div className={styles.coraHeader}><Image unoptimized src="/ecosystem/workspace/cora-spark-3d.webp" width={512} height={512} alt="" className={styles.coraCharacter}/><div className={styles.coraIdentity}><AppIcon name="cora" size={38}/><span className={styles.eyebrow}>{cora.kicker}</span></div></div>
     <h2>{cora.title}</h2><p>{cora.body}</p><ul className={styles.coraCapabilities}>{cora.details.map(([title,desc])=><li key={title}><strong>{title}</strong><span>{desc}</span></li>)}</ul><a className={styles.coraLink} href={pageLink('cora')}>{site.meetCora} <Arrow/></a>
    </div>
    <figure className={styles.coraSample}><a href="/ecosystem/workspace/cora-pilot-sample.png" target="_blank" rel="noreferrer"><Image unoptimized src="/ecosystem/workspace/cora-pilot-sample.png" width={1440} height={900} alt={cora.caption} className={styles.desktopSample}/><Image unoptimized src="/ecosystem/workspace/cora-mobile-sample.png" width={390} height={844} alt={cora.caption} className={styles.mobileSample}/></a><figcaption>{cora.caption}</figcaption></figure>
   </div>
   <p className={styles.coraNote}>{cora.note}</p>
  </div>
 </section>
 <section className={styles.useCases} id="use-cases">
  <div className={`${styles.wrap} ${styles.audienceLayout}`}>
   <div>
    <Headline title={story.audienceTitle} body={story.audienceIntro}/>
    <div className={styles.audiences}>{story.audiences.map(([title,desc])=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div>
    <p className={styles.regionNote}>{story.region}</p>
   </div>
   <aside className={styles.setupPanel} id="getting-started">
    <h2>{story.setupTitle}</h2>
    <ol className={styles.setup}>{story.setup.map(([title,desc],i)=><li key={title}><span aria-hidden="true">{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></li>)}</ol>
    <a className={styles.textLink} href={intake}>{site.contactApply} <Arrow/></a>
   </aside>
  </div>
 </section>
 <section id="why" tabIndex={-1} className={styles.connectionSection}><span id="connections" aria-hidden="true"/>
  <div className={styles.wrap}>
    <aside className={styles.connection}><div><Image unoptimized src="/ecosystem/flow-mark.svg" alt="" width={52} height={52}/></div><div><h3>{site.crmTitle}</h3><p>{site.crmBody}</p></div><a href={pageLink('features')} className={styles.textLink}>{site.crmCta} <Arrow/></a></aside>
  </div>
 </section>
 <section className={styles.trustSection}><div className={styles.wrap}><Headline title={conversion.trustTitle} body={conversion.trustBody}/><div className={styles.trustGrid}>{conversion.trustItems.map(([title,body],i)=><article key={title}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
 <section id="early-access" tabIndex={-1} className={styles.early}>
  <div className={`${styles.wrap} ${styles.earlyGrid}`}>
   <div><h2>{story.ctaTitle}</h2><p>{offer.terms}</p></div>
   <div className={styles.actions}><Button href={intake}>{site.contactApply}</Button><Button href={pageLink('pricing')} secondary>{site.seePlans}</Button></div>
  </div>
 </section>
 <section className={`${styles.section} ${styles.faqSection}`} id="faq"><div className={styles.wrap}><h2>{t.faqTitle}</h2><div className={styles.faqs}>{[story.soloFaq,...t.faqs].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
 <div className={styles.signin}><a href={pilotLogin} className={styles.textLink}>{t.signIn} <Arrow/></a><p><a className={styles.textLink} href={flowLogin}>{site.crmExisting} <Arrow/></a></p></div></div></section>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:'CrewGlobe',description:story.description,applicationCategory:'BusinessApplication',operatingSystem:'Web browser',url:origin+'/'+locale,publisher:{'@type':'Organization',name:'SETU Groups LLC'}}).replace(/</g,'\\u003c')}}/>
 </div>;
}
