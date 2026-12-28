import Link from 'next/link';
import { crewglobe } from '../../../lib/crewglobe-brand.mjs';
import styles from '../styles/interior.module.css';

const copy = {
  en: {
    label: 'The SETU universe', title: 'Build. Sell. Invoice.',
    alt: 'Office-wall concept with the SETU Groups bridge, SETU Tech, SETU Flow and Finaveli, with SETU Trade and SETU Track below.',
    caption: 'Architectural concept illustration.',
    tech: 'Migrate and connect systems', flow: 'Manage sales and customers', fin: 'Create and send invoices',
    more: 'Also in the SETU universe',
  },
  hi: {
    label: 'SETU की दुनिया', title: 'सिस्टम बनाएँ। बिक्री संभालें। इनवॉइस भेजें।',
    alt: 'कार्यालय की दीवार की परिकल्पना: SETU Groups के पुल के साथ SETU Tech, SETU Flow और Finaveli हैं। नीचे SETU Trade और SETU Track हैं।',
    caption: 'वास्तु-परिकल्पना का चित्रण।',
    tech: 'सिस्टम माइग्रेट करें और जोड़ें', flow: 'बिक्री और ग्राहक संबंध संभालें', fin: 'इनवॉइस बनाएँ और भेजें',
    more: 'SETU की दुनिया में और भी',
  },
  ka: {
    label: 'SETU-ს სამყარო', title: 'ააწყვეთ სისტემები. მართეთ გაყიდვები. გაგზავნეთ ინვოისები.',
    alt: 'ოფისის კედლის კონცეფცია: SETU Groups-ის ხიდი, SETU Tech, SETU Flow და Finaveli, ქვემოთ კი SETU Trade და SETU Track.',
    caption: 'არქიტექტურული კონცეფციის ილუსტრაცია.',
    tech: 'სისტემების მიგრაცია და ინტეგრაცია', flow: 'გაყიდვებისა და კლიენტების მართვა', fin: 'ინვოისების შექმნა და გაგზავნა',
    more: 'ასევე SETU-ს სამყაროში',
  },
  ru: {
    label: 'Вселенная SETU', title: 'Создавайте системы. Управляйте продажами. Выставляйте счета.',
    alt: 'Концепция офисной стены: мост SETU Groups и логотипы SETU Tech, SETU Flow и Finaveli, ниже — SETU Trade и SETU Track.',
    caption: 'Иллюстрация архитектурной концепции.',
    tech: 'Миграция и интеграция систем', flow: 'Управление продажами и клиентами', fin: 'Создание и отправка счетов',
    more: 'Также во вселенной SETU',
  },
};

export default function CompanyUniverse({ locale }) {
  const t = copy[locale] ?? copy.en;
  const pillars = [
    ['SETU Tech', t.tech, 'https://tech.setugroups.com/'],
    ['SETU Flow', t.flow, '/products/setu-flow'],
    ['Finaveli', t.fin, '/products/finaveli'],
  ];
  return (
    <section id="our-universe" className={styles.universe} aria-labelledby="universe-heading">
      <p className={styles.eyebrow}>{t.label}</p>
      <h2 className={styles.h2} id="universe-heading">{t.title}</h2>
      <figure className={styles.universeFigure}>
        <img
          src="/story/setu-universe-office-track-v3-1672.webp"
          srcSet="/story/setu-universe-office-track-v3-840.webp 840w, /story/setu-universe-office-track-v3-1672.webp 1672w"
          sizes="(max-width: 780px) 92vw, (max-width: 1280px) 90vw, 1200px"
          width="1672" height="941" alt={t.alt} decoding="async"
        />
        <figcaption>{t.caption}</figcaption>
      </figure>
      <ul className={styles.universePillars}>
        {pillars.map(([name, description, path]) => (
          <li key={name}>
            {path.startsWith('https://') ? <a href={path}>{name}</a> : <Link href={`/${locale}${path}`}>{name}</Link>}
            <p>{description}</p>
          </li>
        ))}
      </ul>
      <p className={styles.universeRelated}>
        {t.more}: <Link href={`/${locale}/industries/global-trade`}>SETU Trade</Link>
        {' · '}<Link href={`/${locale}/products/setu-track`}>SETU Track</Link>
        {' · '}<Link href={`${crewglobe.origin}/${locale}`}>CrewGlobe</Link>
      </p>
    </section>
  );
}
