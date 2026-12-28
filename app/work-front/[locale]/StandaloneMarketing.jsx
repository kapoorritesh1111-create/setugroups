import Image from 'next/image';
import { crewglobe, standaloneRequest } from '../../../lib/crewglobe-brand.mjs';
import { marketingCopy } from './marketing-copy.mjs';
import {siteCopy} from './site-copy.mjs';
import {storyCopy} from './story-copy.mjs';
import {coraCopy} from './cora-copy.mjs';
import {starterMarkets,rateLabel} from './pricing-data.mjs';
import {workPages} from '../../../lib/work-route.mjs';
import styles from './standalone-marketing.module.css';

const pilotLogin='https://app.crewglobe.ge/client-login';
const flowLogin='https://mail.setuflowcrm.com/client-login';
const appIcons=['mail','calendar','meet','drive','people','chat'];
const locales=['en','hi','ka','ru'];
function AppIcon({name,size=56}) {
 return <Image unoptimized src={name==='cora'?'/ecosystem/workspace/cora.svg':`/ecosystem/workspace/${name}.png`} width={size} height={size} alt="" className={styles.icon}/>;
}
function Arrow(){return <span aria-hidden="true">↗</span>;}
function Button({href,children,secondary=false}){return <a href={href} className={secondary?styles.secondary:styles.primary}>{children}<Arrow/></a>;}
function Headline({tag,title,body}){return <><p className={styles.kicker}>{tag}</p><h2>{title}</h2>{body&&<p className={styles.intro}>{body}</p>}</>;}
export function standaloneMetadata(locale,origin,page) {
 const t=marketingCopy(locale),site=siteCopy(locale),story=storyCopy(locale);
 const suffix=workPages.includes(page)?'/'+page:'';
 const title=suffix?site.nav[workPages.indexOf(page)]+' | CrewGlobe':story.title;
 const description=suffix?(page==='cora'?coraCopy(locale).body:story[({features:'featuresIntro',pricing:'priceIntro',contact:'contactIntro'})[page]]):story.description;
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
 const intake=standaloneRequest;
 const pageLink=(page)=>'/'+locale+'/'+page;
 return <div className={styles.page}>
 <section className={styles.hero}>
  <div className={`${styles.wrap} ${styles.heroGrid}`}>
   <div className={styles.heroCopy}>
    <p className={styles.eyebrow}><span aria-hidden="true"/> {story.eyebrow}</p>
    <h1>{story.hero[0]}<span>{story.hero[1]}</span></h1>
    <p className={styles.heroIntro}>{story.heroBody}</p>
    <div className={styles.actions}><Button href={intake}>{t.primary}</Button><Button href={pageLink('pricing')} secondary>{site.seePlans}</Button></div>
    <a href={pageLink('pricing')} className={styles.heroOffer}><span>{site.save}</span><strong>{site.foundingBig}</strong><Arrow/></a>
    <p className={styles.heroStatus}>{t.status}</p>
   </div>
   <figure className={styles.stage}>
    <div className={styles.orbitRings} aria-hidden="true"><i/><i/><i/></div>
    <Image unoptimized src={crewglobe.emblem} width={crewglobe.emblemWidth} height={crewglobe.emblemHeight} alt="" priority className={styles.emblem}/>
    <div className={styles.dock} aria-hidden="true">{[...appIcons,'cora'].map((name,i)=><div className={styles.orbitTile} key={name} data-index={i}><AppIcon name={name} size={52}/><span>{name==='cora'?'Cora':t.apps[i][0]}</span></div>)}</div>
    <figcaption className={styles.stageCaption}>{story.visualLabel}</figcaption>
   </figure>
  </div>
 </section>
 <section className={styles.launchStrip} aria-label={site.founding}><div className={styles.wrap}>
  <div className={styles.launchLead}><span>{site.founding}</span><strong>{site.foundingBig}</strong><p>{site.foundingShort}</p></div>
  <div className={styles.launchMarkets}>{starterMarkets.map((market,i)=><div key={market.key}><span>{site.marketNames[i]}</span><b>{rateLabel(market,'launch')}</b><small>{site.perUser}</small></div>)}</div>
  <a href={pageLink('pricing')} className={styles.launchLink}>{site.seePlans} <Arrow/></a>
 </div></section>
 <section id="workspace" tabIndex={-1} className={styles.section}><span id="apps" aria-hidden="true"/>
  <div className={`${styles.wrap} ${styles.workspaceOverview}`}>
   <div><Headline tag={t.workspaceKicker} title={story.workspaceTitle} body={story.workspaceBody}/><a className={styles.textLink} href={pageLink('features')}>{site.exploreFeatures} <Arrow/></a></div>
   <ul className={styles.cards}>{t.apps.map(([name,title,desc,status],i)=><li key={name} className={styles.appCard}>
    <AppIcon name={appIcons[i]} size={52}/><div className={styles.appSummary}><div><h3>{name}</h3><span className={styles.badge}>{status}</span></div><p>{desc}</p></div>
   </li>)}</ul>
  </div>
 </section>
 <section id="cora" tabIndex={-1} className={styles.cora}>
  <div className={styles.wrap}>
   <div className={styles.coraGrid}>
    <div>
     <div className={styles.coraHeader}><Image unoptimized src="/ecosystem/workspace/cora-spark-3d.webp" width={512} height={512} alt="" className={styles.coraCharacter}/><div className={styles.coraIdentity}><AppIcon name="cora" size={38}/><span className={styles.eyebrow}>{cora.kicker}</span></div></div>
     <h2>{cora.title}</h2><p>{cora.body}</p><a className={styles.coraLink} href={pageLink('cora')}>{site.meetCora} <Arrow/></a>
    </div>
    <figure className={styles.coraSample}><a href="/ecosystem/workspace/cora-pilot-sample.png" target="_blank" rel="noreferrer"><Image unoptimized src="/ecosystem/workspace/cora-pilot-sample.png" width={1050} height={840} alt={cora.caption}/></a><figcaption>{cora.caption}</figcaption></figure>
   </div>
   <ol className={styles.coraSteps} data-illustration="workflow">{cora.steps.map(([title,desc],i)=><li key={title}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{desc}</p></div></li>)}</ol>
   <p className={styles.coraNote}>{cora.note}</p>
  </div>
 </section>
 <section className={styles.useCases} id="use-cases">
  <div className={styles.wrap}>
   <Headline tag={story.audienceKicker} title={story.audienceTitle}/>
   <div className={styles.audiences}>{story.audiences.map(([title,desc,tag,first,second],i)=><article key={title} data-case={i}>
    <div className={styles.caseVisual}><span>{tag}</span><div aria-hidden="true" className={styles.caseIcons}><AppIcon name={first} size={62}/><AppIcon name={second} size={62}/></div></div>
    <div className={styles.caseCopy}><h3>{title}</h3><p>{desc}</p></div>
   </article>)}</div>
   <p className={styles.regionNote}>{story.region}</p>
  </div>
 </section>
 <section id="why" tabIndex={-1} className={`${styles.section} ${styles.alt}`}><span id="connections" aria-hidden="true"/>
  <div className={styles.wrap}>
    <Headline tag={story.eyebrow} title={story.whyTitle} body={story.whyBody}/>
    <div className={styles.benefits}>{t.benefits.map(([number,title,desc])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
    <aside className={styles.connection}><div><Image unoptimized src="/ecosystem/flow-mark.svg" alt="" width={52} height={52}/></div><div><h3>{site.crmTitle}</h3><p>{site.crmBody}</p></div><a href={pageLink('features')} className={styles.textLink}>{site.crmCta} <Arrow/></a></aside>
  </div>
 </section>
 <section className={styles.section} id="getting-started"><div className={styles.wrap}>
  <Headline tag={story.setupKicker} title={story.setupTitle} />
  <ol className={styles.setup}>{story.setup.map(([title,desc],i)=><li key={title}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{desc}</p></li>)}</ol>
  <p className={styles.regionNote}>{story.soloNote}</p>
  <a className={styles.textLink} href={intake}>{site.contactApply} <Arrow/></a>
 </div></section>
 <section id="early-access" tabIndex={-1} className={styles.early}>
  <div className={`${styles.wrap} ${styles.earlyGrid}`}>
   <div><p className={styles.eyebrow}>{site.founding}</p><h2>{site.foundingBig}</h2><p>{site.offerTerms}</p><a className={styles.coraLink} href={pageLink('pricing')}>{site.seePlans} <Arrow/></a></div>
   <div className={styles.offer}><ul>{t.pricingPoints.map(point=><li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul>
    <Button href={intake}>{site.contactApply}</Button><p className={styles.offerFine}>{t.pricingNote}</p>
   </div>
  </div>
 </section>
 <section className={styles.section} id="faq"><div className={styles.wrap}><h2>{t.faqTitle}</h2><div className={styles.faqs}>{[story.soloFaq,...t.faqs].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
 <div className={styles.signin}><a href={pilotLogin} className={styles.textLink}>{t.signIn} <Arrow/></a><p><a className={styles.textLink} href={flowLogin}>{site.crmExisting} <Arrow/></a></p></div></div></section>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:'CrewGlobe',description:story.description,applicationCategory:'BusinessApplication',operatingSystem:'Web browser',url:origin+'/'+locale,publisher:{'@type':'Organization',name:'SETU Groups LLC'}}).replace(/</g,'\\u003c')}}/>
 </div>;
}
