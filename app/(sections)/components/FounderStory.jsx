import Link from 'next/link';
import RegionFlag from './RegionFlag';
import styles from '../styles/interior.module.css';

const copy = {
  en: {
    name: 'Ritesh Kapoor', role: 'Founder of SETU Groups', label: 'Founding story', more: 'How the SETU brands fit together',
    story: 'Before building SETU Groups, Ritesh started businesses and led complex projects across airports, sports venues, hospitals, warehousing and international trade. Working across those environments taught him to pay attention to the handoffs: where people lose context, decisions stall or the same information has to be entered twice.',
    why: 'That experience connects the SETU portfolio. SETU Tech helps teams modernize and connect their systems. SETU Flow helps sales teams carry a customer inquiry through to a quote and an order. Finaveli helps small businesses and accountants create and share invoices without depending on a constant connection.',
    flow: 'Running businesses and leading complex projects taught SETU Groups founder Ritesh Kapoor how easily customer context gets lost between an inquiry, a quote and an order. That’s the problem SETU Flow was built to solve.',
    flowTitle: 'Why we built SETU Flow', storyLink: 'Read the founder story', contact: 'Contact SETU Flow', us: 'United States', ge: 'Georgia', phones: 'Business phone numbers',
  },
  hi: {
    name: 'रितेश कपूर', role: 'SETU Groups के संस्थापक', label: 'स्थापना की कहानी', more: 'SETU के ब्रांड कैसे जुड़े हैं',
    story: 'SETU Groups बनाने से पहले रितेश ने व्यवसाय शुरू किए और हवाई अड्डों, खेल परिसरों, अस्पतालों, गोदामों और अंतरराष्ट्रीय व्यापार में जटिल परियोजनाओं का नेतृत्व किया। इस अनुभव ने उन्हें दिखाया कि काम एक टीम से दूसरी टीम को सौंपते समय जानकारी कहाँ खोती है, फ़ैसले कहाँ अटकते हैं और वही जानकारी दोबारा क्यों भरनी पड़ती है।',
    why: 'यही अनुभव SETU के काम को जोड़ता है। SETU Tech टीमों को अपने सिस्टम आधुनिक बनाने और जोड़ने में मदद करता है। SETU Flow ग्राहक की पूछताछ से कोटेशन और ऑर्डर तक बिक्री संभालता है। Finaveli छोटे व्यवसायों और लेखाकारों को लगातार इंटरनेट कनेक्शन के बिना इनवॉइस बनाने और साझा करने में मदद करता है।',
    flow: 'व्यवसाय चलाने और जटिल परियोजनाओं का नेतृत्व करने के दौरान SETU Groups के संस्थापक रितेश कपूर ने देखा कि पूछताछ, कोटेशन और ऑर्डर के बीच ग्राहक की जानकारी कितनी आसानी से खो सकती है। SETU Flow इसी समस्या को हल करने के लिए बना है।',
    flowTitle: 'हमने SETU Flow क्यों बनाया', storyLink: 'संस्थापक की कहानी पढ़ें', contact: 'SETU Flow से संपर्क करें', us: 'संयुक्त राज्य अमेरिका', ge: 'जॉर्जिया', phones: 'व्यावसायिक फ़ोन नंबर',
  },
  ka: {
    name: 'რიტეშ კაპური', role: 'SETU Groups-ის დამფუძნებელი', label: 'დაარსების ისტორია', more: 'როგორ უკავშირდება SETU-ს ბრენდები ერთმანეთს',
    story: 'SETU Groups-ის შექმნამდე რიტეშმა დააარსა ბიზნესები და ხელმძღვანელობდა რთულ პროექტებს აეროპორტებში, სპორტულ ობიექტებში, საავადმყოფოებში, სასაწყობო მეურნეობასა და საერთაშორისო ვაჭრობაში. ამ გამოცდილებამ დაანახვა, რა ხდება სამუშაოს ერთი გუნდიდან მეორეზე გადაცემისას: ინფორმაცია იკარგება, გადაწყვეტილებები ჭიანურდება და მონაცემების შეყვანა მეორდება.',
    why: 'ეს გამოცდილება SETU-ს მიმართულებებს ერთმანეთთან აკავშირებს. SETU Tech გუნდებს სისტემების განახლებასა და ინტეგრაციაში ეხმარება. SETU Flow გაყიდვების გუნდებს კლიენტის მოთხოვნიდან შეთავაზებასა და შეკვეთამდე მიჰყვება. Finaveli მცირე ბიზნესებსა და ბუღალტრებს ინვოისების შექმნასა და გაზიარებაში ეხმარება მუდმივი ინტერნეტკავშირის გარეშე.',
    flow: 'ბიზნესებისა და რთული პროექტების მართვისას SETU Groups-ის დამფუძნებელმა რიტეშ კაპურმა დაინახა, რამდენად ადვილად იკარგება კლიენტის ინფორმაცია მოთხოვნიდან შეთავაზებასა და შეკვეთამდე. SETU Flow სწორედ ამ პრობლემის გადასაჭრელად შეიქმნა.',
    flowTitle: 'რატომ შევქმენით SETU Flow', storyLink: 'წაიკითხეთ დამფუძნებლის ისტორია', contact: 'დაუკავშირდით SETU Flow-ს', us: 'აშშ', ge: 'საქართველო', phones: 'საკონტაქტო ტელეფონები',
  },
  ru: {
    name: 'Ритеш Капур', role: 'Основатель SETU Groups', label: 'История основания', more: 'Как связаны бренды SETU',
    story: 'До создания SETU Groups Ритеш запускал компании и руководил сложными проектами в аэропортах, на спортивных объектах, в больницах, складской логистике и международной торговле. Этот опыт показал ему, что происходит при передаче работы между командами: теряется контекст, задерживаются решения, а одни и те же данные приходится вводить повторно.',
    why: 'Этот опыт объединяет направления SETU. SETU Tech помогает командам модернизировать и интегрировать системы. SETU Flow помогает отделам продаж вести клиента от запроса до предложения и заказа. Finaveli помогает малому бизнесу и бухгалтерам выставлять и отправлять счета без постоянного подключения к интернету.',
    flow: 'Управляя бизнесом и сложными проектами, основатель SETU Groups Ритеш Капур увидел, как легко потерять детали о клиенте между запросом, предложением и заказом. SETU Flow создан, чтобы решить эту проблему.',
    flowTitle: 'Почему мы создали SETU Flow', storyLink: 'История основателя', contact: 'Связаться с SETU Flow', us: 'США', ge: 'Грузия', phones: 'Телефоны для связи',
  },
};

export function BusinessPhones({ locale = 'en' }) {
  const t = copy[locale] ?? copy.en;
  return <ul className={styles.businessPhones} aria-label={t.phones}>
    <li><a href="tel:+17069936121" aria-label={`${t.us}: +1 706-993-6121`}><RegionFlag country="us"/>+1 706-993-6121</a></li>
    <li><a href="tel:+995551156868" aria-label={`${t.ge}: +995 551 156 868`}><RegionFlag country="ge"/>+995 551 156 868</a></li>
  </ul>;
}

export default function FounderStory({ locale = 'en', flow = false }) {
  const t = copy[locale] ?? copy.en;
  return <section className={`${styles.band} ${styles.founderBand}`} id="founder" aria-labelledby="founder-heading">
    <div className={styles.wrap}>
      <div className={styles.founderCard}>
        <img className={styles.founderPhoto} src="/story/ritesh-kapoor.webp" width="640" height="800" alt={t.name} loading="lazy" decoding="async" />
        <div className={styles.founderContent}>
          <p className={styles.eyebrow}>{flow ? t.flowTitle : t.label}</p>
          <h2 id="founder-heading" className={styles.h2}>{t.name}</h2>
          <p className={styles.founderRole}>{t.role}</p>
          <p>{flow ? t.flow : t.story}</p>
          {flow ? <>
            <Link href={`/${locale}/company#founder`} className={styles.email}>{t.storyLink}</Link>
            <h3>{t.contact}</h3>
            <BusinessPhones locale={locale} />
          </> : <details className={styles.founderDetails}><summary>{t.more}</summary><p>{t.why}</p></details>}
        </div>
      </div>
    </div>
  </section>;
}
