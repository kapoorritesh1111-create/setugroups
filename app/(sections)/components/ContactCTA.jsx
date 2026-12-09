import s from './ContactCTA.module.css';

const email='hello@setugroups.com';

export default function ContactCTA({locale='en'}) {
 const hi=locale==='hi';
 return <section className={s.contact} aria-labelledby="contact-heading">
  <div className={s.container}>
   <div>
    <p className={s.kicker}>{hi?'SETU Groups से संपर्क':'Contact SETU Groups'}</p>
    <h1 className={s.heading} id="contact-heading">{hi?'आइए बातचीत शुरू करें।':"Let’s start a conversation."}</h1>
    <p className={s.intro}>{hi?'सॉफ़्टवेयर, उद्यम परिवर्तन या साझेदारी के बारे में हमें सीधे ईमेल करें।':'Tell us what you’re working on, whether it’s software, enterprise transformation or a new partnership.'}</p>
   </div>
   <aside className={s.mail} aria-labelledby="direct-email">
    <h2 id="direct-email">{hi?'सीधे ईमेल करें':'Email us directly'}</h2>
    <p>{hi?'लिंक आपके ईमेल ऐप में खुलेगा। आप ईमेल पता कॉपी भी कर सकते हैं।':'Open your email app using the link below, or copy the address into your inbox.'}</p>
    <a href={`mailto:${email}`}>{email}<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></a>
   </aside>
  </div>
 </section>;
}
