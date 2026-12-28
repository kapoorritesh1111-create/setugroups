import Image from 'next/image';
import { crewglobe, standaloneRequest } from '../../../lib/crewglobe-brand.mjs';
import { marketingCopy } from './marketing-copy.mjs';
import {siteCopy} from './site-copy.mjs';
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
 const t=marketingCopy(locale),site=siteCopy(locale);
 const suffix=workPages.includes(page)?'/'+page:'';
 const title=suffix?site.nav[workPages.indexOf(page)]+' | CrewGlobe':t.title;
 const description=suffix?site[({features:'featuresIntro',pricing:'priceIntro',cora:'coraIntro',contact:'contactIntro'})[page]]:t.description;
 const canonical=origin+'/'+locale+suffix;
 return {
  title,description,metadataBase:new URL(origin),
  alternates:{canonical,languages:{...Object.fromEntries(locales.map(l=>[l,origin+'/'+l+suffix])),'x-default':origin+(origin.endsWith('.ge')?'/ka':'/en')+suffix}},
  icons:{icon:crewglobe.favicon},openGraph:{type:'website',siteName:'CrewGlobe',title,description,url:canonical,images:[{url:origin+crewglobe.emblem,width:crewglobe.emblemWidth,height:crewglobe.emblemHeight,alt:'CrewGlobe'}]},
  twitter:{card:'summary_large_image',title,description,images:[origin+crewglobe.emblem]},
 };
}
export default async function StandaloneMarketing({params,origin}){
 const {locale}=await params, t=marketingCopy(locale),site=siteCopy(locale);
 const intake=standaloneRequest;
 const pageLink=(page)=>'/'+locale+'/'+page;
 return <div className={styles.page}>
 <section className={styles.hero}>
  <div className={`${styles.wrap} ${styles.heroGrid}`}>
   <div className={styles.heroCopy}>
    <p className={styles.eyebrow}><span aria-hidden="true"/> {t.eyebrow}</p>
    <h1>{t.hero[0]}<span>{t.hero[1]}</span></h1>
    <p className={styles.heroIntro}>{t.heroBody}</p>
    <div className={styles.founding}><p>{site.founding}</p><strong>{site.foundingBig}</strong><span>{site.foundingShort}</span></div>
    <div className={styles.actions}><Button href={intake}>{t.primary}</Button><Button href={pageLink('pricing')} secondary>{site.seePlans}</Button></div>
    <p className={styles.heroStatus}>{t.status}</p>
   </div>
   <div className={styles.stage}>
    <Image unoptimized src={crewglobe.emblem} width={crewglobe.emblemWidth} height={crewglobe.emblemHeight} alt="" priority className={styles.emblem}/>
    <div className={styles.dock} aria-hidden="true">{[...appIcons,'cora'].map(name=><AppIcon key={name} name={name} size={48}/>)}</div>
    <p className={styles.stageCaption}>{t.visualLabel}</p>
   </div>
  </div>
 </section>
 <section id="workspace" tabIndex={-1} className={styles.section}><span id="apps" aria-hidden="true"/>
  <div className={styles.wrap}>
   <Headline tag={t.workspaceKicker} title={t.workspaceTitle} body={t.workspaceBody}/>
   <ul className={styles.cards}>{t.apps.map(([name,title,desc,status],i)=><li key={name} className={styles.appCard}>
    <div className={styles.appTop}><AppIcon name={appIcons[i]}/><span className={styles.badge}>{status}</span></div>
    <p className={styles.appName}>{name}</p><h3>{title}</h3><p>{desc}</p>
   </li>)}</ul>
   <a className={styles.textLink} href={pageLink('features')}>{site.exploreFeatures} <Arrow/></a>
  </div>
 </section>
 <section id="why" tabIndex={-1} className={`${styles.section} ${styles.alt}`}><span id="connections" aria-hidden="true"/>
  <div className={styles.wrap}>
    <Headline tag={t.whyKicker} title={t.whyTitle} body={t.whyBody}/>
    <div className={styles.benefits}>{t.benefits.map(([number,title,desc])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
    <aside className={styles.connection}><div><Image unoptimized src="/ecosystem/flow-mark.svg" alt="" width={52} height={52}/></div><div><h3>{site.crmTitle}</h3><p>{site.crmBody}</p></div><a href={pageLink('features')} className={styles.textLink}>{site.crmCta} <Arrow/></a></aside>
  </div>
 </section>
 <section id="cora" tabIndex={-1} className={styles.cora}>
  <div className={styles.wrap}>
   <div className={styles.coraGrid}>
    <div>
     <div className={styles.coraHeader}><AppIcon name="cora" size={72}/><span className={styles.eyebrow}>{t.coraKicker}</span></div>
     <h2>{t.coraTitle}</h2><p>{t.coraBody}</p>
     <div className={styles.coraNote}>{t.coraNote}</div><a className={styles.coraLink} href={pageLink('cora')}>{site.meetCora} <Arrow/></a>
    </div>
    <ol className={styles.coraSteps}>{t.coraExamples.map(([title,desc],i)=><li key={title}><span aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><h3>{title}</h3><p>{desc}</p></div></li>)}</ol>
   </div>
  </div>
 </section>
 <section className={styles.section}>
  <div className={styles.wrap}>
   <Headline tag={t.audienceKicker} title={t.audienceTitle}/>
   <div className={styles.audiences}>{t.audiences.map(([title,desc])=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div>
   <p className={styles.regionNote}>{t.regions}</p>
  </div>
 </section>
 <section id="early-access" tabIndex={-1} className={styles.early}>
  <div className={`${styles.wrap} ${styles.earlyGrid}`}>
   <div><p className={styles.eyebrow}>{site.founding}</p><h2>{site.foundingBig}</h2><p>{site.offerTerms}</p><a className={styles.coraLink} href={pageLink('pricing')}>{site.seePlans} <Arrow/></a></div>
   <div className={styles.offer}><ul>{t.pricingPoints.map(point=><li key={point}><span aria-hidden="true">✓</span>{point}</li>)}</ul>
    <Button href={intake}>{site.contactApply}</Button><p className={styles.offerFine}>{t.pricingNote}</p>
   </div>
  </div>
 </section>
 <section className={styles.section} id="faq"><div className={styles.wrap}><h2>{t.faqTitle}</h2><div className={styles.faqs}>{t.faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
 <div className={styles.signin}><a href={pilotLogin} className={styles.textLink}>{t.signIn} <Arrow/></a><p><a className={styles.textLink} href={flowLogin}>{site.crmExisting} <Arrow/></a></p></div></div></section>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'SoftwareApplication',name:'CrewGlobe',description:t.description,applicationCategory:'BusinessApplication',operatingSystem:'Web browser',url:origin+'/'+locale,publisher:{'@type':'Organization',name:'SETU Groups LLC'}}).replace(/</g,'\\u003c')}}/>
 </div>;
}
