import Link from 'next/link';
import styles from '../styles/interior.module.css';
import RegionFlag from './RegionFlag';

const copy = {
 en: {
  label:'What we do', heading:'Enterprise delivery and products we build',
  services:'SETU Tech delivers enterprise technology projects, from cloud migration and platform integration to rollout planning and program delivery.',
  products:'SETU Flow and SETU Track are live products. Finaveli is our offline-first invoicing product, currently offered in pilot.',
  tech:'Explore SETU Tech', productLink:'Explore the products',
  locations:'Where we operate', savannah:'Savannah, Georgia, United States', tbilisi:'Tbilisi, Georgia',
  footprint:'We work across U.S. Eastern and Tbilisi time zones. Support hours and handoffs are agreed for each engagement.',
  caseLabel:'How it works in practice', caseTitle:'Blue Orbit International: from event contacts to a follow-up pipeline',
  caseBody:'A browser-based CRM separated buyer and supplier conversations into different pipelines and kept existing details intact when leads were updated. Blue Orbit International confirmed that the core workflow worked.',
 },
 hi: {
  label:'हम क्या करते हैं', heading:'उद्यम परियोजनाएँ और हमारे उत्पाद',
  services:'SETU Tech क्लाउड माइग्रेशन और प्लेटफ़ॉर्म इंटीग्रेशन से लेकर रोलआउट की योजना और कार्यक्रम के क्रियान्वयन तक उद्यम तकनीकी परियोजनाएँ संभालता है।',
  products:'SETU Flow और SETU Track उपलब्ध उत्पाद हैं। हमारा ऑफ़लाइन-प्रथम इनवॉइस उत्पाद Finaveli अभी पायलट में है।',
  tech:'SETU Tech के बारे में जानें', productLink:'उत्पाद देखें',
  locations:'हम कहाँ काम करते हैं', savannah:'सवाना, जॉर्जिया, संयुक्त राज्य अमेरिका', tbilisi:'त्बिलिसी, जॉर्जिया',
  footprint:'हम अमेरिकी ईस्टर्न और त्बिलिसी समय क्षेत्रों में काम करते हैं। सहायता के समय और काम सौंपने की प्रक्रिया हर परियोजना के लिए तय होती है।',
  caseLabel:'व्यावहारिक उदाहरण', caseTitle:'Blue Orbit International: कार्यक्रम के संपर्कों से फ़ॉलो-अप पाइपलाइन तक',
  caseBody:'ब्राउज़र-आधारित CRM ने खरीदारों और आपूर्तिकर्ताओं की बातचीत को अलग पाइपलाइनों में रखा और लीड में बदलाव के दौरान मौजूदा जानकारी सुरक्षित रखी। Blue Orbit International ने पुष्टि की कि मूल प्रक्रिया काम करती थी।',
 },
 ka: {
  label:'რას ვაკეთებთ', heading:'საწარმოთა პროექტები და ჩვენი პროდუქტები',
  services:'SETU Tech ახორციელებს საწარმოთა ტექნოლოგიურ პროექტებს: ღრუბელში მიგრაციას, პლატფორმების ინტეგრაციას, დანერგვის დაგეგმვასა და პროგრამების მართვას.',
  products:'SETU Flow და SETU Track მოქმედი პროდუქტებია. Finaveli, ჩვენი ოფლაინ ინვოისების პროგრამა, ამჟამად საპილოტე რეჟიმშია.',
  tech:'გაეცანით SETU Tech-ს', productLink:'გაეცანით პროდუქტებს',
  locations:'სად ვმუშაობთ', savannah:'სავანა, ჯორჯიის შტატი, აშშ', tbilisi:'თბილისი, საქართველო',
  footprint:'ვმუშაობთ აშშ-ის აღმოსავლეთ და თბილისის დროის სარტყლებში. მხარდაჭერის საათები და სამუშაოს გადაბარების წესი თითოეული პროექტისთვის ცალკე თანხმდება.',
  caseLabel:'მაგალითი პრაქტიკიდან', caseTitle:'Blue Orbit International: ღონისძიების კონტაქტებიდან შემდგომ კომუნიკაციამდე',
  caseBody:'ბრაუზერზე დაფუძნებულმა CRM-მა მყიდველებისა და მომწოდებლების კომუნიკაცია ცალკე ნაკადებად დაყო და პოტენციური კლიენტის ჩანაწერის განახლებისას არსებული ინფორმაცია შეინარჩუნა. Blue Orbit International-მა დაადასტურა, რომ ძირითადი პროცესი მუშაობდა.',
 },
 ru: {
  label:'Чем мы занимаемся', heading:'Корпоративные проекты и собственные продукты',
  services:'SETU Tech реализует технологические проекты для предприятий: перенос в облако, интеграцию платформ, планирование внедрения и управление программами.',
  products:'SETU Flow и SETU Track уже работают. Finaveli, наш продукт для выставления счетов без подключения к интернету, доступен в пилотном режиме.',
  tech:'Узнать о SETU Tech', productLink:'Посмотреть продукты',
  locations:'Где мы работаем', savannah:'Саванна, штат Джорджия, США', tbilisi:'Тбилиси, Грузия',
  footprint:'Мы работаем в часовом поясе Тбилиси и восточном часовом поясе США. Часы поддержки и порядок передачи задач согласовываются для каждого проекта.',
  caseLabel:'Пример из практики', caseTitle:'Blue Orbit International: работа с контактами после мероприятия',
  caseBody:'CRM в браузере разделила переписку с покупателями и поставщиками по двум воронкам и сохраняла имеющиеся данные при обновлении лида. Blue Orbit International подтвердила, что основной процесс работал.',
 },
};

export function OperatingLocations({ locale = 'en', compact = false }) {
  const t = copy[locale] ?? copy.en;
  const id = compact ? 'contact-locations' : 'operating-locations';
  const Heading = compact ? 'h3' : 'h2';
  return <section id={id} aria-labelledby={`${id}-title`} className={styles.operatingLocations}>
    <Heading id={`${id}-title`} className={compact ? styles.locationCompactTitle : styles.h2}>{t.locations}</Heading>
    <ul className={styles.regionList}>
      {[['us', t.savannah], ['ge', t.tbilisi]].map(([country, location]) => <li key={country}><RegionFlag country={country}/><span>{location}</span></li>)}
    </ul>
    {!compact && <p>{t.footprint}</p>}
  </section>;
}

export default function CompanyEvidence({ locale = 'en' }) {
  const t = copy[locale] ?? copy.en;
  return <div className={styles.band}>
    <div className={styles.wrap}>
      <div className={styles.companyEvidence}>
        <section aria-labelledby="company-model-title">
          <p className={styles.eyebrow}>{t.label}</p>
          <h2 className={styles.h2} id="company-model-title">{t.heading}</h2>
          <p>{t.services}</p><p>{t.products}</p>
          <div className={styles.companyModelLinks}>
            <a href="https://tech.setugroups.com/">{t.tech}</a>
            <Link href={`/${locale}/products`}>{t.productLink}</Link>
          </div>
        </section>
        <OperatingLocations locale={locale}/>
      </div>
      <section className={styles.companyCase} id="delivery-evidence" aria-labelledby="company-case-title">
        <p className={styles.eyebrow}>{t.caseLabel}</p>
        <h2 id="company-case-title" className={styles.h2}>{t.caseTitle}</h2>
        <p>{t.caseBody}</p>
      </section>
    </div>
  </div>;
}
