import s from './ContactCTA.module.css';
import CopyEmail from './CopyEmail';
import { BusinessPhones } from './FounderStory';
import { OperatingLocations } from './CompanyEvidence';

const email='hello@setugroups.com';
const copy = {
 en: ['Contact SETU Groups', 'Let’s start a conversation.', 'Tell us what you’re working on, whether it’s software, enterprise transformation or a new partnership.', 'Email us directly', 'Open your email app using the link below, or copy the address into your inbox.'],
 hi: ['SETU Groups से संपर्क', 'आइए बातचीत शुरू करें।', 'सॉफ़्टवेयर, उद्यम परिवर्तन या साझेदारी के बारे में हमें सीधे ईमेल करें।', 'सीधे ईमेल करें', 'लिंक आपके ईमेल ऐप में खुलेगा। आप ईमेल पता कॉपी भी कर सकते हैं।'],
 ka: ['დაუკავშირდით SETU Groups-ს', 'დავიწყოთ საუბარი.', 'მოგვწერეთ, რაზე მუშაობთ: პროგრამულ პროდუქტზე, საწარმოს გარდაქმნაზე თუ ახალ პარტნიორობაზე.', 'მოგვწერეთ პირდაპირ', 'ქვემოთ მოცემული ბმულით გახსენით ელფოსტის აპლიკაცია ან დააკოპირეთ მისამართი.'],
 ru: ['Связаться с SETU Groups', 'Давайте поговорим.', 'Расскажите, над чем вы работаете: над программным продуктом, трансформацией предприятия или новым партнёрством.', 'Напишите нам напрямую', 'Откройте почтовое приложение по ссылке ниже или скопируйте адрес.'],
};

export default function ContactCTA({locale='en'}) {
 const [kicker,heading,intro,mailHeading,mailHelp]=copy[locale]||copy.en;
 return <section className={s.contact} aria-labelledby="contact-heading">
  <div className={s.container}>
   <div>
    <p className={s.kicker}>{kicker}</p>
    <h1 className={s.heading} id="contact-heading">{heading}</h1>
    <p className={s.intro}>{intro}</p>
    <OperatingLocations locale={locale} compact />
   </div>
   <aside className={s.mail} aria-labelledby="direct-email">
    <h2 id="direct-email">{mailHeading}</h2>
    <p>{mailHelp}</p>
    <a href={`mailto:${email}`}>{email}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
    <CopyEmail locale={locale} email={email} />
    <BusinessPhones locale={locale} />
   </aside>
  </div>
 </section>;
}
