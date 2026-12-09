import styles from '../styles/interior.module.css';

const copy={
 en:['Built into SETU Flow','Ask SETU Guru','Get guidance on packaging, quotes and day-to-day workflows without leaving SETU Flow. Guru is available in supported workspaces and works with the information your role can access.','Packaging guidance in the SETU Guru interface, shown in a demonstration workspace.'],
 hi:['SETU Flow में उपलब्ध','SETU Guru से पूछें','SETU Flow छोड़े बिना पैकेजिंग, कोटेशन और रोज़मर्रा के काम पर मार्गदर्शन पाएँ। Guru समर्थित कार्यस्थलों में उपलब्ध है और आपकी भूमिका के लिए उपलब्ध जानकारी का इस्तेमाल करता है।','नमूना कार्यस्थल में SETU Guru के इंटरफ़ेस पर पैकेजिंग मार्गदर्शन।'],
 ka:['SETU Flow-ში ჩაშენებული','ჰკითხეთ SETU Guru-ს','მიიღეთ რჩევები შეფუთვაზე, შეთავაზებებსა და ყოველდღიურ სამუშაოზე SETU Flow-დან გაუსვლელად. Guru ხელმისაწვდომია მხარდაჭერილ სამუშაო სივრცეებში და იყენებს მხოლოდ იმ ინფორმაციას, რომელზეც თქვენი როლით წვდომა გაქვთ.','SETU Guru-ს ინტერფეისში ნაჩვენები შეფუთვის რჩევა. გამოყენებულია სადემონსტრაციო სამუშაო სივრცე.'],
 ru:['Встроено в SETU Flow','Спросите SETU Guru','Получайте подсказки по упаковке, коммерческим предложениям и повседневным задачам, не выходя из SETU Flow. Guru доступен в поддерживаемых рабочих пространствах и использует данные, доступные вашей роли.','Пример совета по упаковке в интерфейсе SETU Guru. Показано демонстрационное рабочее пространство.'],
};

export default function SetuGuruFeature({locale}) {
 const [kicker,title,description,caption]=copy[locale]||copy.en;
 return <section id="setu-guru" className={styles.band} aria-labelledby="guru-title">
  <div className={`${styles.wrap} ${styles.guruFeature}`}>
   <div className={styles.guruIntro}>
    <img src="/ecosystem/guru-badge-3d.webp" width="108" height="108" alt="" loading="lazy" decoding="async" />
    <div><p className={styles.eyebrow}>{kicker}</p><h2 className={styles.h2} id="guru-title">{title}</h2><p>{description}</p></div>
   </div>
   <figure className={styles.guruProof}>
    <img src="/ecosystem/guru-demo.webp" width="610" height="786" alt="" loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
   </figure>
  </div>
 </section>;
}
