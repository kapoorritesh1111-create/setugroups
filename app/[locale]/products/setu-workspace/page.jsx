import Link from 'next/link';
import Image from 'next/image';
import { products, tr } from '../../../../data/interior.mjs';
import { interiorMetadata } from '../../../(sections)/components/InteriorPages';
import styles from './workspace.module.css';
import { crewglobe } from '../../../../lib/crewglobe-brand.mjs';
import { accessRequestHref } from '../../../../lib/crewglobe-brand.mjs';

const entry = products['setu-workspace'];
const path = '/products/setu-workspace';
const workOrigin = crewglobe.origin;
const groupsOrigin = 'https://www.setugroups.com';
const appURL = 'https://mail.setugroups.com/client-login';
const flowAppURL = 'https://mail.setuflowcrm.com/client-login';
const flowURL = 'https://www.setuflowcrm.com/features/setu-workspace';

const modules = ['mail', 'calendar', 'meet', 'drive', 'people', 'chat', 'guru'];
const copy = {
  en: {
    products:'Products', open:'Sign in to CrewGlobe', demo:'Request access', flowSignIn:'Sign in via SETU Flow', pilot:'New to CrewGlobe? Contact us about your business, preferred domain and team size. Access is arranged during our pilot.', connected:'Connected workflow', pilotBadge:'Standalone pilot', strap:'Built for your working day.',
    headline:'Everything you need to stay connected.',
    sub:'Seven tools, one connected workspace. Move from conversations to collaboration without losing the thread.',
    apps:[
      ['Mail','See and manage business email in one place.'],
      ['Calendar','Schedule meetings and organize your day across time zones.'],
      ['Meet','Start a video meeting or invite an external guest.'],
      ['Drive','Organize files in folders and share where enabled.'],
      ['People','Keep your business contacts and address book close at hand.'],
      ['Chat','Team messaging in connected workflows. Standalone team messaging is being introduced during the pilot.'],
      ['Guru','AI-assisted suggestions in supported SETU Flow workflows. Standalone capabilities are being introduced during the pilot.'],
    ],
    work:'Work the way your team does.', workSub:'Use CrewGlobe for communication on its own, or connect the conversation to the business workflow in SETU Flow.',
    teamTitle:'Your daily workspace', teamBody:'Read the email. Plan the meeting. Find the file. Ask a teammate. Keep the essentials within reach, whether you work from a computer or a phone.',
    crmTitle:'Connected to SETU Flow', crmBody:'When enabled, connect business conversations to leads, sales activity and quote approvals. Give teams the context they need to keep work moving.',
    integration:'Explore the CRM integration', note:'Available tools and capabilities depend on your organization’s configuration. Ask SETU about your deployment requirements.',
    cta:'Bring your team together.', ctaSub:'Explore how CrewGlobe can support your business, on its own or with SETU Flow.',
    contact:'Talk to SETU', flowLink:'Explore SETU Flow',
  },
  hi: {
    products:'उत्पाद', open:'CrewGlobe में साइन इन करें', demo:'पहुँच का अनुरोध करें', flowSignIn:'SETU Flow से साइन इन करें', pilot:'CrewGlobe पर नए हैं? अपने व्यवसाय, पसंदीदा डोमेन और टीम के आकार के बारे में हमसे संपर्क करें। पायलट के दौरान पहुँच की व्यवस्था की जाती है।', connected:'जुड़ा कार्यप्रवाह', pilotBadge:'स्वतंत्र पायलट', strap:'आपके रोज़ के काम के लिए।',
    headline:'जुड़े रहने के लिए ज़रूरी सब कुछ।',
    sub:'सात टूल, एक जुड़ा कार्यस्थल। बातचीत से सहयोग तक जाएँ, संदर्भ खोए बिना।',
    apps:[
      ['Mail','व्यावसायिक ईमेल एक जगह देखें और संभालें।'],
      ['Calendar','अलग-अलग समय क्षेत्रों में मीटिंग तय करें और अपना दिन व्यवस्थित करें।'],
      ['Meet','वीडियो मीटिंग शुरू करें या बाहरी अतिथि को आमंत्रित करें।'],
      ['Drive','फ़ाइलें फ़ोल्डर में व्यवस्थित करें और जहाँ सक्षम हो, साझा करें।'],
      ['People','व्यावसायिक संपर्क और पता पुस्तिका अपने पास रखें।'],
      ['Chat','जुड़े कार्यप्रवाह में टीम संदेश। स्वतंत्र टीम संदेश सेवा पायलट के दौरान शुरू की जा रही है।'],
      ['Guru','समर्थित SETU Flow कार्यप्रवाह में AI के सुझाव। स्वतंत्र सुविधाएँ पायलट के दौरान शुरू की जा रही हैं।'],
    ],
    work:'अपनी टीम के तरीके से काम करें।', workSub:'CrewGlobe को संचार के लिए अलग से उपयोग करें या SETU Flow में बातचीत को व्यवसाय के कार्यप्रवाह से जोड़ें।',
    teamTitle:'आपका दैनिक कार्यस्थल', teamBody:'ईमेल पढ़ें। मीटिंग तय करें। फ़ाइल खोजें। सहकर्मी से पूछें। फ़ोन या कंप्यूटर पर ज़रूरी चीज़ें अपने पास रखें।',
    crmTitle:'SETU Flow से जुड़ा', crmBody:'सक्षम होने पर व्यावसायिक बातचीत, लीड, बिक्री गतिविधियों और कोटेशन की मंज़ूरी को जोड़ें। टीम को काम आगे बढ़ाने का संदर्भ दें।',
    integration:'CRM एकीकरण जानें', note:'टूल और क्षमताओं की उपलब्धता आपके संगठन की कॉन्फ़िगरेशन पर निर्भर है। अपनी ज़रूरतों के बारे में SETU से पूछें।',
    cta:'अपनी टीम को साथ लाएँ।', ctaSub:'जानें कि CrewGlobe आपके कारोबार की मदद कैसे कर सकता है, अलग से या SETU Flow के साथ।',
    contact:'SETU से बात करें', flowLink:'SETU Flow जानें',
  },
  ka: {
    products:'პროდუქტები', open:'შედით CrewGlobe-ში', demo:'მოითხოვეთ წვდომა', flowSignIn:'შედით SETU Flow-ით', pilot:'პირველად იყენებთ CrewGlobe-ს? დაგვიკავშირდით თქვენი ბიზნესის, სასურველი დომენისა და გუნდის ზომის შესახებ. წვდომას პილოტის ფარგლებში მოვაწყობთ.', connected:'ინტეგრირებული პროცესები', pilotBadge:'დამოუკიდებელი პილოტი', strap:'შექმნილია თქვენი სამუშაო დღისთვის.',
    headline:'ყველაფერი, რაც კავშირის შესანარჩუნებლად გჭირდებათ.',
    sub:'შვიდი ინსტრუმენტი ერთ სამუშაო სივრცეში. გადადით საუბრიდან თანამშრომლობაზე კონტექსტის დაკარგვის გარეშე.',
    apps:[
      ['Mail','იხილეთ და მართეთ საქმიანი ელფოსტა ერთ სივრცეში.'],
      ['Calendar','დაგეგმეთ შეხვედრები და მოაწესრიგეთ დღე სხვადასხვა დროის სარტყელში.'],
      ['Meet','დაიწყეთ ვიდეოშეხვედრა ან მოიწვიეთ გარე სტუმარი.'],
      ['Drive','მოაწესრიგეთ ფაილები საქაღალდეებში და გააზიარეთ, თუ ფუნქცია ჩართულია.'],
      ['People','ხელთ იქონიეთ საქმიანი კონტაქტები და მისამართების წიგნი.'],
      ['Chat','გუნდური შეტყობინებები ინტეგრირებულ პროცესებში. დამოუკიდებელი ჩატი პილოტის ფარგლებში დაინერგება.'],
      ['Guru','AI რეკომენდაციები მხარდაჭერილ SETU Flow პროცესებში. დამოუკიდებელი ფუნქციები პილოტის ფარგლებში დაინერგება.'],
    ],
    work:'იმუშავეთ ისე, როგორც თქვენს გუნდს სჭირდება.', workSub:'გამოიყენეთ CrewGlobe დამოუკიდებლად კომუნიკაციისთვის ან დაუკავშირეთ საუბრები SETU Flow-ს ბიზნესპროცესებს.',
    teamTitle:'თქვენი ყოველდღიური სამუშაო სივრცე', teamBody:'წაიკითხეთ წერილი. დაგეგმეთ შეხვედრა. მოძებნეთ ფაილი. ჰკითხეთ კოლეგას. აუცილებელი ხელსაწყოები ხელთ გაქვთ კომპიუტერსა თუ ტელეფონზე.',
    crmTitle:'დაკავშირებულია SETU Flow-სთან', crmBody:'ფუნქციის ჩართვისას დააკავშირეთ საქმიანი საუბრები პოტენციურ კლიენტებთან, გაყიდვების აქტივობასა და შეთავაზებების დამტკიცებასთან. გუნდს საჭირო კონტექსტი მიაწოდეთ.',
    integration:'გაეცანით CRM ინტეგრაციას', note:'ინსტრუმენტებისა და ფუნქციების ხელმისაწვდომობა ორგანიზაციის კონფიგურაციაზეა დამოკიდებული. თქვენი მოთხოვნების შესახებ გაესაუბრეთ SETU-ს.',
    cta:'გააერთიანეთ თქვენი გუნდი.', ctaSub:'გაეცანით, როგორ დაეხმარება CrewGlobe თქვენს ბიზნესს დამოუკიდებლად ან SETU Flow-სთან ერთად.',
    contact:'გაესაუბრეთ SETU-ს', flowLink:'გაეცანით SETU Flow-ს',
  },
  ru: {
    products:'Продукты', open:'Войти в CrewGlobe', demo:'Запросить доступ', flowSignIn:'Войти через SETU Flow', pilot:'Впервые в CrewGlobe? Свяжитесь с нами и расскажите о своей компании, домене и размере команды. Доступ предоставляется в рамках пилота.', connected:'Интегрированный процесс', pilotBadge:'Пилот для отдельных команд', strap:'Создано для вашего рабочего дня.',
    headline:'Всё, что нужно, чтобы оставаться на связи.',
    sub:'Семь инструментов в одном рабочем пространстве. Переходите от общения к совместной работе, не теряя контекст.',
    apps:[
      ['Mail','Просматривайте и управляйте деловой почтой в одном месте.'],
      ['Calendar','Планируйте встречи и организуйте день в разных часовых поясах.'],
      ['Meet','Начните видеовстречу или пригласите внешнего гостя.'],
      ['Drive','Организуйте файлы в папках и делитесь ими, если это разрешено.'],
      ['People','Держите деловые контакты и адресную книгу под рукой.'],
      ['Chat','Командные сообщения в интегрированных процессах. Отдельный чат внедряется в рамках пилота.'],
      ['Guru','Подсказки ИИ в поддерживаемых процессах SETU Flow. Отдельные возможности внедряются в рамках пилота.'],
    ],
    work:'Работайте так, как удобно вашей команде.', workSub:'Используйте CrewGlobe для общения отдельно или связывайте разговоры с бизнес-процессами в SETU Flow.',
    teamTitle:'Ваше ежедневное рабочее пространство', teamBody:'Прочитайте письмо. Запланируйте встречу. Найдите файл. Спросите коллегу. Всё необходимое под рукой на компьютере или телефоне.',
    crmTitle:'Интеграция с SETU Flow', crmBody:'При включении интеграции связывайте деловое общение с лидами, продажами и согласованием коммерческих предложений. Сохраняйте нужный команде контекст.',
    integration:'Узнать об интеграции с CRM', note:'Доступность инструментов и функций зависит от настроек вашей организации. Обсудите требования к внедрению с SETU.',
    cta:'Объедините свою команду.', ctaSub:'Узнайте, как CrewGlobe может помочь вашему бизнесу отдельно или вместе с SETU Flow.',
    contact:'Связаться с SETU', flowLink:'Подробнее о SETU Flow',
  },
};

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const base=interiorMetadata(locale,path,entry);
  const canonical=`${workOrigin}/${locale}`;
  return {
    ...base,
    metadataBase:new URL(workOrigin),
    alternates:{canonical,languages:{en:`${workOrigin}/en`,hi:`${workOrigin}/hi`,ka:`${workOrigin}/ka`,ru:`${workOrigin}/ru`,'x-default':`${workOrigin}/en`}},
    icons:{icon:`${groupsOrigin}/story/setu-favicon.ico`},
    openGraph:{...base.openGraph,siteName:'CrewGlobe',url:canonical,images:[{url:`${workOrigin}${entry.image}`,width:entry.width,height:entry.height,alt:tr(locale,entry.alt)}]},
  };
}

function Arrow(){return <span aria-hidden="true">↗</span>;}
function Button({ href, children, secondary=false, external=false }){
  const className=secondary?styles.secondary:styles.primary;
  return external?<a href={href} className={className}>{children}<Arrow/></a>:<Link href={href} className={className}>{children}<Arrow/></Link>;
}
function AppIcon({ name, size=56 }) {
  return <Image unoptimized src={`/ecosystem/workspace/${name}.png`} width={size} height={size} alt="" className={styles.icon}/>;
}

export default async function Page({ params, dedicated=false }) {
  const { locale } = await params;
  const t=copy[locale]??copy.en;
  const contact=accessRequestHref(locale,process.env.NEXT_PUBLIC_CREWGLOBE_ACCESS_REQUEST_URL);
  return <div className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.wrap}>
        {!dedicated&&<nav aria-label={locale==='en'?'Breadcrumb':t.products} className={styles.breadcrumb}>
          <Link href={`/${locale}/products`}>{t.products}</Link><span aria-hidden="true">/</span><span aria-current="page">CrewGlobe</span>
        </nav>}
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            {!dedicated&&<div className={styles.brand}><Image unoptimized src={entry.mark} width={45} height={45} alt="" priority/><span>CrewGlobe<small className={styles.endorsement}>by SETU Groups</small></span></div>}
            <h1>{tr(locale,entry.heading)}</h1>
            <p>{tr(locale,entry.description)}</p>
            <div className={styles.actions}><Button external href={appURL}>{t.open}</Button><Button external href={contact} secondary>{t.demo}</Button></div>
            <a className={styles.flowSignIn} href={flowAppURL}>{t.flowSignIn} <Arrow/></a>
            {!dedicated&&<a className={styles.flowSignIn} style={{marginInlineStart:12}} href={`${workOrigin}/${locale}`}>crewglobe.com <Arrow/></a>}
            <div className={styles.heroNote}><span aria-hidden="true"/> {t.strap}</div>
          </div>
          <div className={styles.stage}>
            <div className={styles.stageHalo}/>
            <Image unoptimized src={entry.image} width={entry.width} height={entry.height} alt={tr(locale,entry.alt)} priority className={styles.emblem}/>
            <div className={styles.dock} aria-hidden="true">{modules.map(name=><AppIcon key={name} name={name} size={48}/>)}</div>
          </div>
        </div>
      </div>
    </section>
    <section id="apps" className={styles.apps}>
      <div className={styles.wrap}>
        <p className={styles.kicker}>{tr(locale,entry.eyebrow)}</p>
        <h2>{t.headline}</h2>
        <p className={styles.intro}>{t.sub}</p>
        <ul className={styles.appGrid}>{t.apps.map(([name,description],i)=><li key={modules[i]} className={styles.appCard}>
          <AppIcon name={modules[i]} size={64}/>
          <h3>{name}</h3>{(name==='Chat'||name==='Guru')&&<span className={styles.status}>{t.pilotBadge}</span>}<p>{description}</p>
        </li>)}</ul>
      </div>
    </section>
    <section id="connections" className={styles.connections}>
      <div className={styles.wrap}>
        <h2>{t.work}</h2>
        <p className={styles.intro}>{t.workSub}</p>
        <div className={styles.two}>
          <article className={styles.team}>
            <div className={styles.connectionArt}><Image unoptimized src={entry.image} width={entry.width} height={entry.height} alt="" sizes="(max-width: 680px) 320px, 420px" loading="lazy"/></div>
            <div className={styles.connectionCopy}><h3>{t.teamTitle}</h3><p>{t.teamBody}</p><a className={styles.link} href={appURL}>{t.open} <Arrow/></a></div>
          </article>
          <article className={styles.flow}>
            <div className={styles.bridgeArt}><Image unoptimized src={entry.mark} width={68} height={68} alt=""/><span aria-hidden="true" className={styles.bridge}>···<b>↔</b>···</span><Image unoptimized src="/ecosystem/flow-mark.svg" width={72} height={72} alt="SETU Flow"/></div>
            <div className={styles.connectionCopy}><h3>{t.crmTitle}</h3><p>{t.crmBody}</p><a className={styles.link} href={flowURL}>{t.integration} <Arrow/></a></div>
          </article>
        </div>
        <p className={styles.notice}>{t.note}</p>
      </div>
    </section>
    <section id="early-access" className={styles.final}>
      <div className={styles.wrap}><h2>{t.cta}</h2><p>{t.pilot}</p><div className={styles.actions}><Button external href={contact}>{t.demo}</Button><Button external href={`${groupsOrigin}/${locale}/products/setu-flow`} secondary>{t.flowLink}</Button></div></div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'SoftwareApplication',name:'CrewGlobe',
      description:tr(locale,entry.description),applicationCategory:'BusinessApplication',operatingSystem:'Web browser',
      url:`${workOrigin}/${locale}`,publisher:{'@type':'Organization',name:'SETU Groups LLC'}
    }).replace(/</g,'\\u003c')}}/>
  </div>;
}
