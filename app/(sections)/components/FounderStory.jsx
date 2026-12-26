import Link from 'next/link';
import RegionFlag from './RegionFlag';
import styles from '../styles/interior.module.css';

const copy = {
  en: {
    name: 'Ritesh Kapoor', role: 'Founder of SETU Groups', label: 'Founding story', more: "How that experience shaped SETU",
    story: "Ritesh started in field engineering and restaurant operations before leading enterprise technology programs. Over a decade at Seren IT Consulting Group, he helped organizations select vendors and implement infrastructure, point-of-sale and business systems across the United States, the Middle East and Scotland.",
    experienceLabel: "Selected work before SETU Groups",
    experience: [
      ["Mission Health", "Coordinated IT implementation for a 60,000-square-foot surgical tower."],
      ["Pierson Wireless", "Led 20 support and project management professionals overseeing network service delivery across 125 sites."],
      ["US Foods and KeHE", "Coordinated digital program delivery at US Foods and owned product roadmaps at KeHE."],
    ],
    why: "Those roles taught him to judge a technology change by how people use it after go-live. He founded SETU Groups to bring that perspective to enterprise delivery through SETU Tech and to build software for recurring problems he saw in day-to-day operations.",
    flow: 'Running businesses and leading complex projects taught SETU Groups founder Ritesh Kapoor how easily customer context gets lost between an inquiry, a quote and an order. That’s the problem SETU Flow was built to solve.',
    flowTitle: 'Why we built SETU Flow', storyLink: 'Read the founder story', contact: 'Contact SETU Flow', us: 'United States', ge: 'Georgia', phones: 'Business phone numbers',
  },
  hi: {
    name: 'रितेश कपूर', role: 'SETU Groups के संस्थापक', label: 'स्थापना की कहानी', more: "इस अनुभव ने SETU को कैसे आकार दिया",
    story: "रितेश ने फ़ील्ड इंजीनियरिंग और रेस्तराँ संचालन से शुरुआत की, फिर एंटरप्राइज़ तकनीकी कार्यक्रमों का नेतृत्व किया। Seren IT Consulting Group में एक दशक के दौरान उन्होंने अमेरिका, मध्य पूर्व और स्कॉटलैंड में संगठनों को विक्रेता चुनने और इन्फ़्रास्ट्रक्चर, पॉइंट-ऑफ़-सेल और व्यावसायिक सिस्टम लागू करने में मदद की।",
    experienceLabel: "SETU Groups से पहले के कुछ काम",
    experience: [
      ["Mission Health", "60,000 वर्ग फ़ुट के सर्जिकल टावर में आईटी सिस्टम लागू करने का समन्वय किया।"],
      ["Pierson Wireless", "125 साइटों पर नेटवर्क सेवा की देखरेख करने वाली 20 सदस्यीय सहायता और परियोजना प्रबंधन टीम का नेतृत्व किया।"],
      ["US Foods और KeHE", "US Foods में डिजिटल कार्यक्रमों के क्रियान्वयन का समन्वय किया और KeHE में उत्पाद रोडमैप की ज़िम्मेदारी संभाली।"],
    ],
    why: "इन भूमिकाओं ने उन्हें सिखाया कि तकनीकी बदलाव की असली कसौटी यह है कि लॉन्च के बाद लोग उसका उपयोग कैसे करते हैं। इसी नज़रिए को SETU Tech की एंटरप्राइज़ परियोजनाओं में लाने और रोज़मर्रा के काम में बार-बार दिखने वाली समस्याओं के लिए सॉफ़्टवेयर बनाने के लिए उन्होंने SETU Groups शुरू किया।",
    flow: 'व्यवसाय चलाने और जटिल परियोजनाओं का नेतृत्व करने के दौरान SETU Groups के संस्थापक रितेश कपूर ने देखा कि पूछताछ, कोटेशन और ऑर्डर के बीच ग्राहक की जानकारी कितनी आसानी से खो सकती है। SETU Flow इसी समस्या को हल करने के लिए बना है।',
    flowTitle: 'हमने SETU Flow क्यों बनाया', storyLink: 'संस्थापक की कहानी पढ़ें', contact: 'SETU Flow से संपर्क करें', us: 'संयुक्त राज्य अमेरिका', ge: 'जॉर्जिया', phones: 'व्यावसायिक फ़ोन नंबर',
  },
  ka: {
    name: 'რიტეშ კაპური', role: 'SETU Groups-ის დამფუძნებელი', label: 'დაარსების ისტორია', more: "როგორ ჩამოაყალიბა ამ გამოცდილებამ SETU",
    story: "რიტეშმა კარიერა ადგილზე ტექნიკური მომსახურებითა და რესტორნის მართვით დაიწყო, შემდეგ კი კორპორაციულ ტექნოლოგიურ პროგრამებს ხელმძღვანელობდა. Seren IT Consulting Group-ში ათი წლის განმავლობაში ორგანიზაციებს აშშ-ში, ახლო აღმოსავლეთსა და შოტლანდიაში მომწოდებლების არჩევაში, ინფრასტრუქტურის, სალარო და ბიზნესსისტემების დანერგვაში ეხმარებოდა.",
    experienceLabel: "გამოცდილება SETU Groups-ის დაარსებამდე",
    experience: [
      ["Mission Health", "კოორდინაციას უწევდა IT სისტემების დანერგვას 60 000 კვადრატული ფუტის ფართობის ქირურგიულ კორპუსში."],
      ["Pierson Wireless", "ხელმძღვანელობდა ტექნიკური მხარდაჭერისა და პროექტების მართვის 20-კაციან გუნდს, რომელიც 125 ობიექტზე ქსელურ მომსახურებას უწევდა ზედამხედველობას."],
      ["US Foods და KeHE", "US Foods-ში ციფრული პროგრამების განხორციელებას უწევდა კოორდინაციას, KeHE-ში კი პროდუქტების განვითარების გეგმებზე აგებდა პასუხს."],
    ],
    why: "ამ როლებმა ასწავლა, რომ ტექნოლოგიური ცვლილება იმით ფასდება, როგორ იყენებენ მას ადამიანები დანერგვის შემდეგ. მან SETU Groups დააარსა, რათა ეს მიდგომა SETU Tech-ის კორპორაციულ პროექტებში გამოეყენებინა და ყოველდღიურ საქმიანობაში განმეორებადი პრობლემებისთვის პროგრამები შეექმნა.",
    flow: 'ბიზნესებისა და რთული პროექტების მართვისას SETU Groups-ის დამფუძნებელმა რიტეშ კაპურმა დაინახა, რამდენად ადვილად იკარგება კლიენტის ინფორმაცია მოთხოვნიდან შეთავაზებასა და შეკვეთამდე. SETU Flow სწორედ ამ პრობლემის გადასაჭრელად შეიქმნა.',
    flowTitle: 'რატომ შევქმენით SETU Flow', storyLink: 'წაიკითხეთ დამფუძნებლის ისტორია', contact: 'დაუკავშირდით SETU Flow-ს', us: 'აშშ', ge: 'საქართველო', phones: 'საკონტაქტო ტელეფონები',
  },
  ru: {
    name: 'Ритеш Капур', role: 'Основатель SETU Groups', label: 'История основания', more: "Как этот опыт повлиял на SETU",
    story: "Ритеш начал карьеру в выездном техническом сервисе и ресторанном бизнесе, а затем руководил корпоративными технологическими программами. За десять лет в Seren IT Consulting Group он помогал организациям в США, на Ближнем Востоке и в Шотландии выбирать поставщиков и внедрять инфраструктуру, кассовые и бизнес-системы.",
    experienceLabel: "Избранные проекты и роли до SETU Groups",
    experience: [
      ["Mission Health", "Координировал внедрение ИТ в хирургическом корпусе площадью 60 000 квадратных футов."],
      ["Pierson Wireless", "Руководил командой из 20 специалистов поддержки и менеджеров проектов, отвечавшей за сетевое обслуживание 125 объектов."],
      ["US Foods и KeHE", "Координировал реализацию цифровых программ в US Foods и отвечал за продуктовые планы в KeHE."],
    ],
    why: "Эти роли научили его оценивать технологические изменения по тому, как люди пользуются ими после запуска. Он основал SETU Groups, чтобы применять этот подход в корпоративных проектах SETU Tech и создавать ПО для задач, которые регулярно возникают в повседневной работе.",
    flow: 'Управляя бизнесом и сложными проектами, основатель SETU Groups Ритеш Капур увидел, как легко потерять детали о клиенте между запросом, предложением и заказом. SETU Flow создан, чтобы решить эту проблему.',
    flowTitle: 'Почему мы создали SETU Flow', storyLink: 'История основателя', contact: 'Связаться с SETU Flow', us: 'США', ge: 'Грузия', phones: 'Телефоны для связи',
  },
};

export function BusinessPhones({ locale = 'en' }) {
  const t = copy[locale] ?? copy.en;
  return <ul className={styles.businessPhones} aria-label={t.phones}>
    <li><a href="tel:+17069936121" aria-label={`${t.us}: +1 706-993-6121`}><RegionFlag country="us"/>+1 706-993-6121</a></li>
    <li><a href="tel:+995551156858" aria-label={`${t.ge}: +995 551 15 68 58`}><RegionFlag country="ge"/>+995 551 15 68 58</a></li>
  </ul>;
}

export default function FounderStory({ locale = 'en', flow = false }) {
  const t = copy[locale] ?? copy.en;
  return <section className={`${styles.band} ${styles.founderBand}`} id="founder" aria-labelledby="founder-heading">
    <div className={styles.wrap}>
      <div className={styles.founderCard}>
        <img className={styles.founderPhoto} src="/story/ritesh-kapoor.webp" width="640" height="800" alt={t.name} loading="lazy" decoding="async" />
        <div className={styles.founderContent}>
          <p className={flow ? styles.eyebrow : `${styles.eyebrow} ${styles.founderStoryLabel}`}>{flow ? t.flowTitle : t.label}</p>
          <h2 id="founder-heading" className={styles.h2}>{t.name}</h2>
          <p className={styles.founderRole}>{t.role}</p>
          <p>{flow ? t.flow : t.story}</p>
          {flow ? <>
            <Link href={`/${locale}/company#founder`} className={styles.email}>{t.storyLink}</Link>
            <h3>{t.contact}</h3>
            <BusinessPhones locale={locale} />
          </> : <>
            <h3 className={styles.founderExperienceTitle}>{t.experienceLabel}</h3>
            <ul className={styles.founderExperience}>
              {t.experience.map(([company, experience]) => (
                <li key={company}><strong>{company}</strong><span>{experience}</span></li>
              ))}
            </ul>
            <details className={styles.founderDetails}><summary>{t.more}</summary><p>{t.why}</p></details>
          </>}
        </div>
      </div>
    </div>
  </section>;
}
