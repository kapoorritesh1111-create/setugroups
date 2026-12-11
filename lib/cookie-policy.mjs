export const NOTICE_KEY = 'setu-cookie-notice-v1';
export const NOTICE_DAYS = 180;
export const noticeExpiry = (now = Date.now()) => now + NOTICE_DAYS * 86_400_000;
export const noticeSeen = (value, now = Date.now()) => {
  const until = Number(value);
  return Number.isFinite(until) && until > now && until <= noticeExpiry(now);
};

export const cookieCopy = {
  en: {
    title:'Cookies and browser storage', short:'We do not use these preferences for advertising or analytics. If you choose a language or theme, this site can remember it in your browser.',
    link:'Cookie policy', dismiss:'Got it', reset:'Show this notice again', resetDone:'The cookie notice was reopened.',
    intro:'This policy covers the public SETU Groups corporate site. SETU products and linked services have their own notices. SETU Groups LLC operates this site.',
    storage:'Browser storage on this site', items:[
      ['setu-language','First-party cookie. Remembers your language after you use the language menu. Up to 12 months.'],
      ['theme','First-party local storage. Remembers your light or dark theme after you change it. Retained until you clear this site’s browser data.'],
      [NOTICE_KEY,'First-party local storage. Remembers that you acknowledged this notice for up to 180 days. It does not authorize tracking.']
    ],
    providersTitle:'Hosting and location', providers:'Our hosting provider, Vercel, processes technical information such as IP addresses and request times to serve and protect the site. The site uses the country inferred from the connection to suggest a default language. We do not store your IP or country in a preference cookie. This site does not load optional analytics or advertising tags.',
    choicesTitle:'Your choices and privacy requests', choices:'You can switch languages or themes at any time. Clear or block cookies and site data in your browser if you do not want this site to remember your choices. Pages remain accessible, but those choices may reset. For information about your personal data or to submit a privacy request, contact SETU Groups LLC:',
  },
  ka: {
    title:'ქუქი-ფაილები და ბრაუზერის მეხსიერება', short:'ამ პარამეტრებს რეკლამისთვის ან ანალიტიკისთვის არ ვიყენებთ. ენის ან თემის შეცვლისას საიტს შეუძლია თქვენი არჩევანი ბრაუზერში დაიმახსოვროს.',
    link:'ქუქი-ფაილების პოლიტიკა', dismiss:'გასაგებია', reset:'შეტყობინების ხელახლა ჩვენება', resetDone:'შეტყობინება ხელახლა გაიხსნა.',
    intro:'ეს პოლიტიკა ვრცელდება SETU Groups-ის საჯარო კორპორაციულ ვებსაიტზე. SETU-ს პროდუქტებსა და ბმულებით მითითებულ სერვისებს შესაძლოა საკუთარი წესები ჰქონდეთ. საიტს მართავს SETU Groups LLC.',
    storage:'რას ინახავს საიტი ბრაუზერში', items:[
      ['setu-language','საიტის საკუთარი ქუქი-ფაილი. ენის მენიუში გაკეთებულ არჩევანს ინახავს მაქსიმუმ 12 თვის განმავლობაში.'],
      ['theme','საიტის საკუთარი ლოკალური მეხსიერება. თემის შეცვლის შემდეგ ინახავს ღია ან მუქ რეჟიმს, სანამ ამ საიტის მონაცემებს ბრაუზერიდან არ წაშლით.'],
      [NOTICE_KEY,'საიტის საკუთარი ლოკალური მეხსიერება. მაქსიმუმ 180 დღის განმავლობაში იმახსოვრებს, რომ შეტყობინებას გაეცანით. ეს თვალთვალის ნებართვა არ არის.']
    ],
    providersTitle:'ჰოსტინგი და ენის შერჩევა', providers:'საიტის მუშაობისა და დაცვისთვის ჰოსტინგის პროვაიდერი Vercel ამუშავებს ტექნიკურ ინფორმაციას, მაგალითად, IP მისამართსა და მოთხოვნის დროს. კავშირის მიხედვით განსაზღვრულ ქვეყანას საიტი საწყისი ენის შესარჩევად იყენებს. IP მისამართსა და ქვეყანას არჩევანის ქუქი-ფაილში არ ვინახავთ. საიტი არ ტვირთავს არჩევით ანალიტიკურ ან სარეკლამო ტეგებს.',
    choicesTitle:'თქვენი არჩევანი და კონფიდენციალურობის საკითხები', choices:'ენისა და თემის შეცვლა ნებისმიერ დროს შეგიძლიათ. თუ არ გსურთ, საიტმა თქვენი არჩევანი დაიმახსოვროს, ბრაუზერის პარამეტრებში წაშალეთ ან დაბლოკეთ ქუქი-ფაილები და საიტის მონაცემები. გვერდები კვლავ ხელმისაწვდომი იქნება, თუმცა არჩევანი შეიძლება განულდეს. პერსონალურ მონაცემებთან დაკავშირებული ინფორმაციისთვის ან მოთხოვნის გასაგზავნად დაუკავშირდით SETU Groups LLC-ს:',
  },
  ru: {
    title:'Файлы cookie и данные браузера', short:'Мы не используем эти настройки для рекламы или аналитики. Когда вы выбираете язык или тему, сайт может запомнить ваш выбор в браузере.',
    link:'Политика использования cookie', dismiss:'Понятно', reset:'Показать уведомление снова', resetDone:'Уведомление снова открыто.',
    intro:'Эта политика относится к публичному корпоративному сайту SETU Groups. Для продуктов SETU и сторонних сервисов по ссылкам могут действовать отдельные правила. Сайтом управляет SETU Groups LLC.',
    storage:'Что хранится в вашем браузере', items:[
      ['setu-language','Собственный файл cookie сайта. Запоминает язык после выбора в меню. До 12 месяцев.'],
      ['theme','Локальное хранилище сайта. Запоминает светлую или тёмную тему после её изменения, пока вы не очистите данные этого сайта в браузере.'],
      [NOTICE_KEY,'Локальное хранилище сайта. Запоминает ознакомление с уведомлением на срок до 180 дней. Оно не разрешает отслеживание.']
    ],
    providersTitle:'Хостинг и выбор языка', providers:'Хостинг-провайдер Vercel обрабатывает технические данные, например IP-адрес и время запроса, чтобы сайт работал и оставался защищённым. Для выбора языка по умолчанию сайт использует страну, определённую по вашему подключению. Мы не сохраняем IP-адрес или страну в файле настроек cookie. Сайт не загружает необязательные аналитические или рекламные скрипты.',
    choicesTitle:'Ваши настройки и запросы о данных', choices:'Язык и тему можно изменить в любое время. Если не хотите сохранять выбор, удалите или заблокируйте файлы cookie и данные сайта в браузере. Страницы останутся доступными, но настройки могут сброситься. Чтобы получить сведения о персональных данных или направить запрос о конфиденциальности, обратитесь в SETU Groups LLC:',
  },
  hi: {
    title:'कुकी और ब्राउज़र स्टोरेज', short:'हम इन प्राथमिकताओं का इस्तेमाल विज्ञापन या विश्लेषण के लिए नहीं करते। भाषा या थीम बदलने पर साइट आपकी पसंद ब्राउज़र में याद रख सकती है।',
    link:'कुकी नीति', dismiss:'समझ गया', reset:'यह सूचना फिर दिखाएँ', resetDone:'सूचना फिर खोल दी गई है।',
    intro:'यह नीति SETU Groups की सार्वजनिक कॉर्पोरेट वेबसाइट पर लागू है। SETU के उत्पादों और लिंक वाली बाहरी सेवाओं की अपनी सूचनाएँ हो सकती हैं। इस साइट का संचालन SETU Groups LLC करती है।',
    storage:'साइट आपके ब्राउज़र में क्या रखती है', items:[
      ['setu-language','साइट की अपनी कुकी। भाषा मेन्यू में चुनी गई भाषा को अधिकतम 12 महीने तक याद रखती है।'],
      ['theme','साइट का लोकल स्टोरेज। थीम बदलने पर लाइट या डार्क मोड याद रखता है, जब तक आप ब्राउज़र में इस साइट का डेटा नहीं मिटाते।'],
      [NOTICE_KEY,'साइट का लोकल स्टोरेज। अधिकतम 180 दिन तक याद रखता है कि आपने सूचना पढ़ ली। इससे ट्रैकिंग की अनुमति नहीं मिलती।']
    ],
    providersTitle:'होस्टिंग और भाषा का चयन', providers:'होस्टिंग प्रदाता Vercel साइट चलाने और सुरक्षित रखने के लिए IP पते और अनुरोध के समय जैसी तकनीकी जानकारी संसाधित करता है। साइट प्रारंभिक भाषा चुनने के लिए आपके कनेक्शन से अनुमानित देश का इस्तेमाल करती है। हम प्राथमिकता वाली कुकी में IP पता या देश नहीं रखते। यह साइट वैकल्पिक विश्लेषण या विज्ञापन स्क्रिप्ट लोड नहीं करती।',
    choicesTitle:'आपकी पसंद और गोपनीयता अनुरोध', choices:'भाषा या थीम कभी भी बदल सकते हैं। अगर आप नहीं चाहते कि साइट पसंद याद रखे, तो ब्राउज़र में कुकी और साइट का डेटा मिटाएँ या ब्लॉक करें। पेज खुलेंगे, लेकिन पसंद रीसेट हो सकती है। व्यक्तिगत डेटा की जानकारी या गोपनीयता अनुरोध के लिए SETU Groups LLC से संपर्क करें:',
  },
};
