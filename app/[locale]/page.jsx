import Image from 'next/image';
import Link from 'next/link';
import s from './home.module.css';

const words = {
 en: {
  eye:'Global perspective. Purposeful technology.', hero:['Connecting business.','Engineering progress.'],
  deck:'Intelligent software, enterprise transformation and industry-specific innovation, built around the way the world does business.',
  explore:'Explore our ecosystem', partner:'Partner with us', stats:['Years of leadership experience','Years in global trade','Technology perspective'],
  sections:['The SETU ecosystem','Enterprise expertise','Industry intelligence','Innovation','Our story'],
  product:['Different challenges.','One connected vision.','Purpose-built platforms that simplify complexity and help businesses grow.'],
  titles:['Sales & business intelligence','Workforce & operations','Financial workflows'],
  descriptions:['From the first customer conversation to pricing, quotations, sales execution and business intelligence.','People, projects, time and financial visibility in one workspace.','Modern, multilingual offline invoicing for businesses and accounting firms. Currently in pilot.'],
  discover:'Discover', expertise:['Beyond software.','Built for transformation.','From untangling legacy systems to shipping the tools your teams need, we bring enterprise delivery and hands-on engineering together.'],
  services:[['Enterprise Transformation','Modernize platforms and operating models without losing sight of the people who use them.'],['Applied AI','Put reliable assistive intelligence and automation inside real workflows.'],['Product Engineering','Build and evolve software around the work your teams actually do.'],['Program Delivery','Keep complex technology programs aligned, accountable and moving.']],
  industry:['Technology that understands your business.','Purpose-built technology starts with knowing how the work gets done.'],
  markets:[['Packaging & Manufacturing','Industry-specific sales, pricing and operational intelligence.'],['International Trade','Connect commercial operations and global supply chains.'],['Accounting & Finance','Multilingual financial workflows and invoicing.'],['Enterprise Technology','Digital transformation and operational modernization.']],
  innovation:['Intelligence.','With purpose.','Artificial intelligence should simplify the way businesses operate, not add another layer of complexity.','Explore SETU innovation'],
  chips:['SETU Guru','Automation','Applied AI','Business intelligence','Workflow orchestration'],
  story:['Built on experience.','Driven by possibilities.','SETU means bridge. We connect business expertise, technology and people to make meaningful progress.','Our founding leadership brings over 25 years of experience across enterprise technology, software, brand development and international business.','Discover our story'],
  final:["Let’s build",'what’s next.',"Whether you’re transforming an enterprise, growing a business or building something entirely new, we’re ready to connect.",'Start a conversation']
 },
 hi: {
  eye:'वैश्विक दृष्टिकोण। उद्देश्यपूर्ण तकनीक।', hero:['कारोबार को जोड़ें।','प्रगति को आकार दें।'],
  deck:'बुद्धिमान सॉफ़्टवेयर, उद्यम परिवर्तन और उद्योग के लिए विशेष नवाचार, दुनिया के काम करने के तरीके को ध्यान में रखकर।',
  explore:'हमारे उत्पाद देखें', partner:'हमसे साझेदारी करें', stats:['वर्षों का नेतृत्व अनुभव','वर्षों का वैश्विक व्यापार अनुभव','तकनीकी दृष्टिकोण'],
  sections:['SETU उत्पाद परिवार','उद्यम विशेषज्ञता','उद्योग की समझ','नवाचार','हमारी कहानी'],
  product:['अलग चुनौतियाँ।','एक साझा दृष्टि।','ऐसे प्लेटफ़ॉर्म जो जटिलता कम करें और कारोबार को बढ़ने में मदद दें।'],
  titles:['बिक्री और कारोबारी विश्लेषण','कार्यबल और संचालन','वित्तीय कार्यप्रवाह'],
  descriptions:['ग्राहक से पहली बातचीत, मूल्य निर्धारण और कोटेशन से लेकर बिक्री और विश्लेषण तक।','लोग, प्रोजेक्ट, समय और वित्तीय जानकारी एक कार्यस्थल में।','कारोबारों और लेखा फ़र्मों के लिए आधुनिक बहुभाषी ऑफ़लाइन चालान। अभी पायलट चरण में।'],
  discover:'जानें', expertise:['सॉफ़्टवेयर से आगे।','परिवर्तन के लिए तैयार।','हम उद्यम स्तर के क्रियान्वयन और व्यावहारिक इंजीनियरिंग को साथ लाते हैं।'],
  services:[['उद्यम परिवर्तन','प्लेटफ़ॉर्म और काम के तरीकों का आधुनिकीकरण।'],['व्यावहारिक AI','दैनिक काम में भरोसेमंद सहायता और स्वचालन।'],['उत्पाद इंजीनियरिंग','टीमों के वास्तविक काम के लिए सॉफ़्टवेयर।'],['कार्यक्रम क्रियान्वयन','जटिल तकनीकी कार्यक्रमों को सही दिशा में रखें।']],
  industry:['ऐसी तकनीक जो आपके कारोबार को समझे।','सही तकनीक की शुरुआत काम को समझने से होती है।'],
  markets:[['पैकेजिंग और निर्माण','उद्योग के अनुसार बिक्री, मूल्य और संचालन।'],['अंतरराष्ट्रीय व्यापार','व्यापार और वैश्विक आपूर्ति शृंखलाओं को जोड़ें।'],['लेखा और वित्त','बहुभाषी वित्तीय कार्यप्रवाह और चालान।'],['उद्यम तकनीक','डिजिटल परिवर्तन और संचालन का आधुनिकीकरण।']],
  innovation:['बुद्धिमत्ता।','एक उद्देश्य के साथ।','कृत्रिम बुद्धिमत्ता को काम सरल बनाना चाहिए, जटिल नहीं।','SETU नवाचार देखें'],
  chips:['SETU Guru','स्वचालन','व्यावहारिक AI','कारोबारी विश्लेषण','कार्यप्रवाह समन्वय'],
  story:['अनुभव की नींव।','संभावनाओं की ओर।','SETU का अर्थ है पुल। हम कारोबारी अनुभव, तकनीक और लोगों को जोड़ते हैं।','संस्थापक नेतृत्व को उद्यम तकनीक, सॉफ़्टवेयर, ब्रांड विकास और अंतरराष्ट्रीय कारोबार में 25 से अधिक वर्षों का अनुभव है।','हमारी कहानी जानें'],
  final:['आइए मिलकर बनाएं','एक बेहतर भविष्य।','उद्यम परिवर्तन, कारोबार का विस्तार या किसी नई शुरुआत के लिए हमसे जुड़ें।','बातचीत शुरू करें']
 }
};
const products=[['SETU Flow','setu-flow','flow'],['SETU Track','setu-track','track'],['Finaveli','finaveli','finaveli']];
const services=['enterprise-transformation','applied-ai-automation','product-engineering','program-delivery'];
const markets=[['packaging-manufacturing','packaging'],['global-trade','trade'],['accounting-professional-services','accounting'],['enterprise-technology','enterprise']];
const site=(process.env.NEXT_PUBLIC_SITE_URL||'https://www.setugroups.com').replace(/\/$/,'');
export async function generateMetadata({params}) {
 const {locale}=await params;
 return {title: locale==='hi'?'SETU Groups | कारोबार, तकनीक और बुद्धिमत्ता':'SETU Groups | Connecting business. Engineering progress.',
 description:words[locale]?.deck||words.en.deck,alternates:{canonical:site+'/'+locale,languages:{en:site+'/en',hi:site+'/hi','x-default':site+'/en'}}};
}

function Arrow(){return <span aria-hidden="true" className={s.arrow}><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;}
function Heading({children,second}){return <h2 className={s.heading}>{children}{second&&<span>{second}</span>}</h2>;}
function Caption({index,children}){return <p className={s.caption}>0{index} <span aria-hidden="true">/</span> {children}</p>;}
function Picture({asset,alt,priority=false,sizes='(max-width: 730px) 94vw, 45vw',className=''}){
 return <Image unoptimized src={asset} alt={alt} fill sizes={sizes} priority={priority} className={className}/>;
}

export default async function HomePage({params}){
 const {locale}=await params; const t=words[locale]||words.en;
 const path=(value)=>`/${locale}${value}`;
 return <>
  <section className={s.hero}>
   <div className={s.wrap}>
    <div className={s.heroGrid}>
     <div className={s.heroText}>
      <p className={s.caption}>{t.eye}</p>
      <h1>{t.hero[0]}<span>{t.hero[1]}</span></h1>
      <p className={s.dek}>{t.deck}</p>
      <div className={s.actions}>
       <Link href="#ecosystem" className={s.primary}>{t.explore} <Arrow/></Link>
       <Link href={path('/contact')} className={s.secondary}>{t.partner}</Link>
      </div>
     </div>
     <div className={s.heroImage}><Picture priority asset="/story/bridge-sculpture.webp" alt=""/></div>
    </div>
    <dl className={s.stats}>{['25+','10+',locale==='hi'?'वैश्विक':'Global'].map((v,i)=><div key={v}><dt>{v}</dt><dd>{t.stats[i]}</dd></div>)}</dl>
   </div>
  </section>
  <section id="ecosystem" className={s.porcelain}>
   <div className={s.wrap}>
    <Caption index={1}>{t.sections[0]}</Caption><Heading second={t.product[1]}>{t.product[0]}</Heading>
    <p className={s.intro}>{t.product[2]}</p>
    <div className={s.productGrid}>
     {products.map(([name,slug,asset],i)=><article className={s.productCard} data-product={asset} key={slug}>
      <div className={s.productCopy}>
       <span className={s.productKicker}>{t.titles[i]}</span>
       <h3 className={s.productName}><img src={`/ecosystem/${asset}-mark.${asset==='flow'?'svg':'webp'}`} alt="" width="38" height="38" loading="lazy"/>{name}</h3><p>{t.descriptions[i]}</p>
       <Link href={path('/products/'+slug)} className={s.textLink}>{t.discover} {name} <Arrow/></Link>
      </div>
      <div className={s.productArt}><Picture asset={`/ecosystem/${asset}.webp`} alt={locale==='hi'?`${name} का डेमो`:`${name} application with demonstration data`} /></div>
     </article>)}
    </div>
   </div>
  </section>
  <section className={s.silver}>
   <div className={s.wrap}>
    <div className={s.editorial}>
     <div><Caption index={2}>{t.sections[1]}</Caption><Heading second={t.expertise[1]}>{t.expertise[0]}</Heading><p className={s.intro}>{t.expertise[2]}</p></div>
     <div className={s.editorialArt}><Picture asset="/story/architecture.webp" alt="" /></div>
    </div>
    <div className={s.serviceGrid}>{t.services.map(([title,desc],i)=><Link key={title} href={path('/expertise/'+services[i])} className={s.service}><span className={s.index}>0{i+1}</span><h3>{title}</h3><p>{desc}</p><Arrow/></Link>)}</div>
   </div>
  </section>
  <section className={s.white}>
   <div className={s.wrap}>
    <Caption index={3}>{t.sections[2]}</Caption><Heading>{t.industry[0]}</Heading>
    <p className={s.intro}>{t.industry[1]}</p>
    <div className={s.industryGrid}>{t.markets.map(([title,desc],i)=><Link key={title} className={s.industry} href={path('/industries/'+markets[i][0])}>
     <div className={s.industryArt}><Picture asset={`/story/${markets[i][1]}.webp`} alt="" sizes="(max-width: 650px) 90vw, (max-width: 970px) 45vw, 24vw" /></div><h3>{title}<Arrow/></h3><p>{desc}</p>
    </Link>)}</div>
   </div>
  </section>
  <section className={s.innovation}>
   <div className={`${s.wrap} ${s.editorial}`}>
    <div>
     <Caption index={4}>{t.sections[3]}</Caption><Heading second={t.innovation[1]}>{t.innovation[0]}</Heading>
     <p className={s.intro}>{t.innovation[2]}</p><ul className={s.chips}>{t.chips.map(label=><li key={label}>{label}</li>)}</ul>
     <Link href={path('/innovation')} className={s.textLink}>{t.innovation[3]} <Arrow/></Link>
    </div>
    <div className={s.network} aria-hidden="true"><Picture asset="/story/network.svg" alt=""/></div>
   </div>
  </section>
  <section className={s.porcelain}>
   <div className={`${s.wrap} ${s.editorial} ${s.story}`}>
    <div><Caption index={5}>{t.sections[4]}</Caption><Heading second={t.story[1]}>{t.story[0]}</Heading><p className={s.intro}>{t.story[2]}</p><p className={s.intro}>{t.story[3]}</p><Link href={path('/company#our-story')} className={s.textLink}>{t.story[4]} <Arrow/></Link></div>
    <div className={s.editorialArt}><Picture asset="/story/bridge.webp" alt=""/></div>
   </div>
  </section>
  <section className={s.final}>
   <div className={s.wrap}><Heading second={t.final[1]}>{t.final[0]}</Heading><p className={s.intro}>{t.final[2]}</p><Link href={path('/contact')} className={s.primary}>{t.final[3]} <Arrow/></Link></div>
  </section>
 </>;
}
