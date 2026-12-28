import { interiorLocales } from './interior-locales.mjs';
import { crewglobe } from '../lib/crewglobe-brand.mjs';

export function tr(locale, pair) {
  if (!pair) return undefined;
  if (locale === 'ka' || locale === 'ru') {
    return interiorLocales[pair[0]]?.[locale === 'ka' ? 0 : 1] ?? pair[0];
  }
  return pair[locale === 'hi' ? 1 : 0];
}
export const labels = {
  home: ['Home', 'होम'],
  products: ['Products', 'उत्पाद'],
  expertise: ['Expertise', 'विशेषज्ञता'],
  industries: ['Industries', 'उद्योग'],
  company: ['Company', 'कंपनी'],
  innovation: ['Innovation', 'नवाचार'],
  useCases: ['Industry use cases', 'उद्योग उपयोग के उदाहरण'],
  newsroom: ['Insights & newsroom', 'विचार और समाचार'],
  discuss: ['Discuss your project', 'अपनी परियोजना पर बात करें'],
  walkthrough: ['Request a walkthrough', 'डेमो का अनुरोध करें'],
  learn: ['Learn more', 'और जानें'],
  productSites: ['Visit product site', 'उत्पाद की वेबसाइट देखें'],
  challenges: ['What it solves', 'यह क्या हल करता है'],
  approach: ['How we help', 'हम कैसे मदद करते हैं'],
  outcomes: ['Expected outcomes', 'अपेक्षित परिणाम'],
  includes: ['What it includes', 'इसमें क्या शामिल है'],
  engagement: ['Ways to work together', 'मिलकर काम करने के तरीके'],
  related: ['Related pages', 'संबंधित पृष्ठ'],
  breadcrumb: ['Breadcrumb', 'पृष्ठ क्रम'],
  pilot: ['Ask about the pilot', 'पायलट के बारे में पूछें'],
  endorsement: ['Powered by SETU Groups LLC', 'SETU Groups LLC द्वारा समर्थित'],
};

export const products = {
  'setu-flow': {
    title: ['SETU Flow', 'SETU Flow'],
    eyebrow: ['Sales & Business Intelligence', 'बिक्री और व्यवसाय विश्लेषण'],
    heading: ['From first conversation to order.', 'पहली बातचीत से ऑर्डर तक।'],
    description: ['Bring buyer and supplier relationships, pricing, quotations, approvals and orders into one workspace for trade and packaging teams.', 'व्यापार और पैकेजिंग टीमों के लिए खरीदारों और आपूर्तिकर्ताओं, मूल्य निर्धारण, कोटेशन, मंज़ूरियों और ऑर्डर को एक कार्यस्थल में जोड़ें।'],
    image: '/ecosystem/flow-order-demo-v2.webp',
    width: 1628,
    height: 858,
    alt: ['SETU Flow demo showing order execution and documents needed before dispatch', 'SETU Flow डेमो: ऑर्डर पर काम और डिस्पैच से पहले ज़रूरी दस्तावेज़'],
    external: 'https://www.setuflowcrm.com/',
    features: [
      ['Capture inquiries and save customer conversations, meetings and follow-ups with the lead.', 'पूछताछ दर्ज करें और लीड के साथ ग्राहक की बातचीत, मीटिंग और फ़ॉलो-अप सहेजें।'],
      ['Prepare packaging quotations using product specifications and pricing tools, and manage revisions and approvals.', 'पैकेजिंग के विनिर्देशों और मूल्य निर्धारण टूल से कोटेशन बनाएँ, और संशोधन व मंज़ूरियाँ संभालें।'],
      ['Hand approved business to orders and keep related records and documents together.', 'स्वीकृत सौदे को ऑर्डर में बदलें और संबंधित रिकॉर्ड व दस्तावेज़ साथ रखें।'],
      ['Use reports and SETU Guru where enabled. Module availability varies by workspace.', 'जहाँ सक्षम हों वहाँ रिपोर्ट और SETU Guru का उपयोग करें। मॉड्यूल की उपलब्धता कार्यस्थल पर निर्भर है।'],
    ],
    outcomes: [
      ['Keep customer context through every handoff.', 'हर हस्तांतरण में ग्राहक का संदर्भ बनाए रखें।'],
      ['Control revisions and pricing approvals.', 'संशोधनों और मूल्य मंज़ूरियों को नियंत्रित करें।'],
      ['See sales and operational progress in one place.', 'बिक्री और संचालन की प्रगति एक जगह देखें।'],
    ],
    related: ['/industries/packaging-manufacturing', '/industries/global-trade', '/innovation'],
  },
  'setu-workspace': {
    title: ['CrewGlobe', 'CrewGlobe'],
    mark: crewglobe.mark,
    eyebrow: ['Communication & Collaboration', 'संचार और सहयोग'],
    heading: ['One place to work together.', 'मिलकर काम करने की एक जगह।'],
    description: ['Bring business email, calendars, meetings, files and contacts together. Chat and AI assistance are being introduced in the standalone pilot, with connected workflows available in SETU Flow.', 'व्यावसायिक ईमेल, कैलेंडर, मीटिंग, फ़ाइलें और संपर्क एक साथ लाएँ। स्वतंत्र पायलट में चैट और AI सहायता शुरू की जा रही है; SETU Flow में जुड़े कार्यप्रवाह उपलब्ध हैं।'],
    image: crewglobe.emblem,
    width: crewglobe.emblemWidth,
    height: crewglobe.emblemHeight,
    alt: ['CrewGlobe three-dimensional brand emblem', 'CrewGlobe का त्रिआयामी ब्रांड चिह्न'],
    external: 'https://mail.setuflowcrm.com/',
    related: ['/products/setu-flow', '/innovation'],
  },
  'setu-track': {
    title: ['SETU Track', 'SETU Track'],
    mark: '/ecosystem/track-mark-v3.webp',
    eyebrow: ['Workforce & Operations', 'कार्यबल और संचालन'],
    heading: ['See where work, time and approvals stand.', 'काम, समय और मंज़ूरियों की स्थिति देखें।'],
    description: ['Organize people, projects, timesheets and approvals, and prepare the records your finance team needs for payroll.', 'लोगों, परियोजनाओं, टाइमशीट और मंज़ूरियों को व्यवस्थित करें, और पेरोल के लिए वित्त टीम की ज़रूरत के रिकॉर्ड तैयार करें।'],
    image: '/ecosystem/track-workspace-v3.webp',
    width: 1120,
    height: 680,
    alt: ['SETU Track weekly timesheet with example project hours and the time-entry editor', 'उदाहरण परियोजना घंटों और समय दर्ज करने के फ़ॉर्म के साथ SETU Track की साप्ताहिक टाइमशीट'],
    features: [
      ['Record time by person, project and period.', 'व्यक्ति, परियोजना और अवधि के अनुसार समय दर्ज करें।'],
      ['Give managers a defined timesheet review and approval process.', 'प्रबंधकों को टाइमशीट की समीक्षा और मंज़ूरी की स्पष्ट प्रक्रिया दें।'],
      ['Prepare approved records for payroll and export reports. Review time and activity by project and person.', 'पेरोल और रिपोर्ट निर्यात के लिए स्वीकृत रिकॉर्ड तैयार करें। परियोजना और व्यक्ति के अनुसार समय और गतिविधि देखें।'],
      ['Separate administrative and operational responsibilities through role-based access.', 'भूमिका-आधारित पहुँच से प्रशासनिक और संचालन की ज़िम्मेदारियाँ अलग रखें।'],
    ],
    outcomes: [
      ['Know what has been submitted and what still needs review.', 'जानें क्या जमा हुआ और किसकी समीक्षा बाकी है।'],
      ['Keep project activity visible across pay periods.', 'भुगतान अवधियों में परियोजनाओं का काम स्पष्ट रखें।'],
      ['Reduce manual consolidation before payroll.', 'पेरोल से पहले रिकॉर्ड जोड़ने का मैन्युअल काम घटाएँ।'],
    ],
    related: ['/industries/accounting-professional-services', '/expertise/program-delivery'],
  },
  finaveli: {
    title: ['Finaveli', 'Finaveli'],
    eyebrow: ['Financial Workflows · Pilot', 'वित्तीय कार्यप्रवाह · पायलट'],
    heading: ['Invoicing that speaks your language.', 'आपकी भाषा में इनवॉइस।'],
    description: ['Finaveli is an offline-first invoicing workspace for businesses and accounting firms. Open the web app on a phone or computer.', 'Finaveli व्यवसायों और लेखा फ़र्मों के लिए ऑफ़लाइन इनवॉइस कार्यस्थल है। फ़ोन या कंप्यूटर पर वेब ऐप खोलें।'],
    external: 'https://finaveli.com/',
    image: '/ecosystem/finaveli.webp',
    width: 1320,
    height: 775,
    alt: ['Finaveli invoice editor and preview showing a sample invoice', 'नमूना इनवॉइस दिखाता Finaveli संपादक और पूर्वावलोकन'],
    features: [
      ['Work in English, Georgian, Russian or Ukrainian. Invoice labels follow the selected language; an invoice can also be bilingual.', 'अंग्रेज़ी, जॉर्जियाई, रूसी या यूक्रेनी में काम करें। इनवॉइस के लेबल चुनी हुई भाषा में आते हैं; इनवॉइस द्विभाषी भी हो सकता है।'],
      ['Set up business details, payment instructions and optional branding; print invoices or save them as PDFs.', 'व्यवसाय का विवरण, भुगतान निर्देश और वैकल्पिक ब्रांडिंग सेट करें; इनवॉइस प्रिंट करें या PDF में सहेजें।'],
      ['Accounting firms can export a personalized offline workspace for one business without including other businesses or the firm’s invoice history.', 'लेखा फर्म किसी एक व्यवसाय के लिए अलग ऑफ़लाइन कार्यस्थल निर्यात कर सकती हैं। इसमें दूसरे व्यवसायों की जानकारी या फर्म का इनवॉइस इतिहास शामिल नहीं होता।'],
      ['Records stay in the browser or installed app where you create them. Use a backup to move or restore data; there is no automatic cross-device sync.', 'रिकॉर्ड उसी ब्राउज़र या इंस्टॉल किए गए ऐप में रहते हैं जहाँ उन्हें बनाया गया है। डेटा ले जाने या वापस लाने के लिए बैकअप का इस्तेमाल करें; डिवाइस अपने आप सिंक नहीं होते।'],
    ],
    outcomes: [
      ['Create and manage invoices without a continuous internet connection.', 'लगातार इंटरनेट के बिना इनवॉइस बनाएँ और संभालें।'],
      ['Give each client a workspace with their own registered business identity.', 'हर ग्राहक को उसकी पंजीकृत व्यवसाय पहचान वाला कार्यस्थल दें।'],
      ['Keep backups you can use when changing browsers or versions.', 'ब्राउज़र या संस्करण बदलते समय इस्तेमाल के लिए बैकअप रखें।'],
    ],
    related: ['/industries/accounting-professional-services'],
  },
};

export const expertise = {
  'enterprise-transformation': {
    title: ['Enterprise Transformation', 'एंटरप्राइज़ परिवर्तन'],
    heading: ['Modernize the work, not just the tools.', 'केवल टूल नहीं, काम करने का तरीका आधुनिक बनाएँ।'],
    description: ['Redesign business processes, ownership and the systems that support them so modernization improves the day-to-day work.', 'व्यावसायिक प्रक्रियाएँ, ज़िम्मेदारियाँ और उन्हें सहारा देने वाली प्रणालियाँ फिर से डिज़ाइन करें, ताकि आधुनिकीकरण रोज़ के काम को बेहतर बनाए।'],
    challenges: ['Fragmented ownership, inconsistent workflows and reporting that arrives too late.', 'बँटी हुई ज़िम्मेदारियाँ, असंगत कार्यप्रवाह और देर से मिलने वाली रिपोर्ट।'],
    approach: ['Map the existing work, agree the next operating model, and plan a staged rollout with measurable checkpoints.', 'वर्तमान काम का नक्शा बनाएँ, नया संचालन मॉडल तय करें और मापने योग्य पड़ावों के साथ चरणबद्ध शुरुआत करें।'],
    outcomes: ['Clearer accountability, fewer handoffs and operating metrics teams can act on.', 'स्पष्ट ज़िम्मेदारी, कम हस्तांतरण और उपयोगी संचालन मापदंड।'],
    engagement: ['Discovery and roadmap, targeted process redesign, or delivery partnership.', 'आकलन और रोडमैप, किसी प्रक्रिया का नया डिज़ाइन या डिलीवरी भागीदारी।'],
    related: ['/expertise/program-delivery', '/industries/enterprise-technology'],
  },
  'cloud-atlassian': {
    title: ['Cloud & Atlassian', 'क्लाउड और Atlassian'],
    heading: ['Move to cloud with a clear cutover plan.', 'स्पष्ट स्विचओवर योजना के साथ क्लाउड पर जाएँ।'],
    description: ['Plan Jira, Confluence and IT service management modernization around the workflows, apps and people that depend on them.', 'Jira, Confluence और आईटी सेवा प्रबंधन के आधुनिकीकरण की योजना उन कार्यप्रवाहों, ऐप और टीमों के अनुसार बनाएँ जो उन पर निर्भर हैं।'],
    challenges: ['Application dependencies, complex configurations and the risk of disruptions during cutover.', 'ऐप की परस्पर निर्भरता, जटिल कॉन्फ़िगरेशन और बदलाव के दौरान काम रुकने का जोखिम।'],
    approach: ['Inventory dependencies, test app parity and critical workflows, and validate migration waves before cutover.', 'निर्भरताओं की सूची बनाएँ, ऐप और महत्वपूर्ण कार्यप्रवाह टेस्ट करें, और स्विचओवर से पहले माइग्रेशन चरण सत्यापित करें।'],
    outcomes: ['A tested migration path, defined go-live checks and a clear support handoff.', 'परीक्षित माइग्रेशन मार्ग, शुरुआत की तय जाँच और सहायता टीम को स्पष्ट हस्तांतरण।'],
    engagement: ['Cloud readiness assessment, migration planning, or wave-by-wave delivery support.', 'क्लाउड तैयारी का आकलन, माइग्रेशन योजना या हर चरण की डिलीवरी में सहायता।'],
    related: ['/expertise/enterprise-transformation', '/industries/enterprise-technology'],
  },
  'applied-ai-automation': {
    title: ['Applied AI & Automation', 'व्यावहारिक एआई और स्वचालन'],
    heading: ['Use intelligence where it changes the work.', 'बुद्धिमान टूल वहाँ लगाएँ जहाँ काम बेहतर होता है।'],
    description: ['Apply AI and automation to specific decisions and repetitive tasks, with clear permissions and human review where it matters.', 'स्पष्ट अनुमतियों और ज़रूरी जगह मानव समीक्षा के साथ एआई और स्वचालन को विशिष्ट निर्णयों और दोहराए जाने वाले काम में लगाएँ।'],
    challenges: ['Knowledge locked in messages, repetitive checks and unclear ownership of AI-generated decisions.', 'संदेशों में बिखरी जानकारी, बार-बार की जाँच और एआई के निर्णयों की अस्पष्ट ज़िम्मेदारी।'],
    approach: ['Choose bounded use cases, define trusted sources and approvals, and test real workflows before rollout.', 'स्पष्ट दायरे वाले उपयोग चुनें, भरोसेमंद स्रोत और मंज़ूरी नियम तय करें, और शुरुआत से पहले असली कार्यप्रवाह टेस्ट करें।'],
    outcomes: ['Faster access to usable information, with decisions staff can still review and own.', 'उपयोगी जानकारी जल्दी मिले और निर्णय कर्मचारियों की समीक्षा व ज़िम्मेदारी में रहें।'],
    engagement: ['Workflow assessment, focused pilot, or production integration.', 'कार्यप्रवाह आकलन, केंद्रित पायलट या प्रोडक्शन एकीकरण।'],
    related: ['/innovation', '/products/setu-flow'],
  },
  'product-engineering': {
    title: ['Product Engineering', 'उत्पाद इंजीनियरिंग'],
    heading: ['Build software around the way teams work.', 'टीम के काम करने के तरीके के अनुसार सॉफ़्टवेयर बनाएँ।'],
    description: ['Design and build software, integrations and operational tools grounded in real workflows and maintainable architecture.', 'असली कार्यप्रवाह और रखरखाव योग्य आर्किटेक्चर के आधार पर सॉफ़्टवेयर, एकीकरण और संचालन टूल डिज़ाइन करें।'],
    challenges: ['Off-the-shelf tools that leave gaps, brittle integrations and slow feedback between users and delivery teams.', 'तैयार टूल में छूटे काम, कमज़ोर एकीकरण और उपयोगकर्ताओं से डिलीवरी टीम तक धीमा फ़ीडबैक।'],
    approach: ['Validate the workflow with users, implement in increments and test the full path before release.', 'उपयोगकर्ताओं के साथ कार्यप्रवाह सत्यापित करें, छोटे चरणों में बनाएँ और रिलीज़ से पहले पूरा रास्ता टेस्ट करें।'],
    outcomes: ['A usable product with clearer release gates and an architecture your team can maintain.', 'उपयोगी उत्पाद, स्पष्ट रिलीज़ जाँच और ऐसा आर्किटेक्चर जिसका टीम रखरखाव कर सके।'],
    engagement: ['Prototype, architecture review, or delivery from design through release.', 'प्रोटोटाइप, आर्किटेक्चर समीक्षा या डिज़ाइन से रिलीज़ तक डिलीवरी।'],
    related: ['/products', '/expertise/enterprise-transformation'],
  },
  'program-delivery': {
    title: ['Program Delivery', 'प्रोग्राम डिलीवरी'],
    heading: ['Keep complex work moving.', 'जटिल काम को आगे बढ़ाते रहें।'],
    description: ['Connect delivery planning, decisions, risks and stakeholder reporting across teams and workstreams.', 'टीमों और काम की अलग धाराओं में डिलीवरी योजना, निर्णय, जोखिम और हितधारक रिपोर्टिंग जोड़ें।'],
    challenges: ['Dependencies that show up late, competing priorities and reporting that does not drive decisions.', 'देर से दिखने वाली निर्भरताएँ, टकराती प्राथमिकताएँ और ऐसी रिपोर्ट जिनसे निर्णय नहीं हो पाते।'],
    approach: ['Define ownership, build an integrated plan, and manage scope, risks and readiness through regular review.', 'ज़िम्मेदारी तय करें, एकीकृत योजना बनाएँ और नियमित समीक्षा से दायरा, जोखिम व तैयारी संभालें।'],
    outcomes: ['Visible milestones, earlier decisions and transparent handovers.', 'स्पष्ट पड़ाव, समय पर निर्णय और पारदर्शी हस्तांतरण।'],
    engagement: ['Delivery leadership, program governance setup, or independent readiness review.', 'डिलीवरी नेतृत्व, प्रोग्राम गवर्नेंस की स्थापना या स्वतंत्र तैयारी समीक्षा।'],
    related: ['/expertise/cloud-atlassian', '/products/setu-track'],
  },
};

export const industries = {
  'packaging-manufacturing': {
    title: ['Packaging & Manufacturing', 'पैकेजिंग और विनिर्माण'],
    heading: ['Keep the specification with the sale.', 'बिक्री के साथ विनिर्देश भी रखें।'],
    description: ['Connect packaging requirements, quotes and order handoff without losing the product details that determine price and feasibility.', 'पैकेजिंग की ज़रूरत, कोटेशन और ऑर्डर हस्तांतरण जोड़ें, ताकि मूल्य और व्यवहार्यता तय करने वाले उत्पाद विवरण न खोएँ।'],
    challenges: ['Dimensions, materials and quantities are often spread across messages and files. A quote revision can leave production looking at an outdated specification.', 'आकार, सामग्री और मात्रा अक्सर संदेशों और फ़ाइलों में बिखरी रहती हैं। कोटेशन में बदलाव होने पर उत्पादन टीम पुराना विनिर्देश देख सकती है।'],
    approach: ['Capture requirements with the lead, use packaging-specific configuration and pricing tools, and keep quote versions and approvals together through order handoff.', 'लीड के साथ ज़रूरतें दर्ज करें, पैकेजिंग के कॉन्फ़िगरेशन और मूल्य टूल लगाएँ, और ऑर्डर हस्तांतरण तक कोटेशन संस्करण और मंज़ूरियाँ साथ रखें।'],
    outcomes: ['Compare quotes and orders against the same product context, and identify where sales work stalls.', 'एक ही उत्पाद संदर्भ में कोटेशन और ऑर्डर की तुलना करें और देखें बिक्री का काम कहाँ अटक रहा है।'],
    related: ['/products/setu-flow', '/expertise/product-engineering'],
  },
  'global-trade': {
    title: ['International Trade & Distribution', 'अंतरराष्ट्रीय व्यापार और वितरण'],
    heading: ['Give every trade relationship a record.', 'हर व्यापारिक संबंध का एक रिकॉर्ड रखें।'],
    description: ['Give sourcing and sales teams continuity across buyer and supplier relationships, commercial conversations and order handoff.', 'सोर्सिंग और बिक्री टीमों के लिए खरीदारों और आपूर्तिकर्ताओं के संबंध, व्यावसायिक बातचीत और ऑर्डर हस्तांतरण का संदर्भ बनाए रखें।'],
    challenges: ['Trade-show contacts, product requests, commercial documents and follow-ups can lose context as teams and time zones change.', 'टीमें और समय क्षेत्र बदलने पर ट्रेड शो के संपर्क, उत्पाद अनुरोध, दस्तावेज़ और फ़ॉलो-अप का संदर्भ खो सकता है।'],
    approach: ['Record relationships and next actions, maintain quotation and approval history, and connect agreed scope to order records.', 'संबंध और अगले काम दर्ज करें, कोटेशन व मंज़ूरी का इतिहास रखें, और तय दायरे को ऑर्डर रिकॉर्ड से जोड़ें।'],
    outcomes: ['Know who owns the next action and what has already been agreed.', 'जानें अगले काम की ज़िम्मेदारी किसकी है और क्या तय हो चुका है।'],
    related: ['/products/setu-flow', '/expertise/enterprise-transformation'],
  },
  'accounting-professional-services': {
    title: ['Accounting & Professional Services', 'लेखा और पेशेवर सेवाएँ'],
    heading: ['Give firms and their clients a clearer path to billing.', 'फर्म और उनके ग्राहकों के लिए बिलिंग आसान बनाएँ।'],
    description: ['Support multilingual invoicing with Finaveli, and give teams a separate way to manage time and approvals with SETU Track.', 'Finaveli से बहुभाषी इनवॉइस बनाएँ, और SETU Track से टीम के समय और मंज़ूरियों का अलग प्रबंधन करें।'],
    challenges: ['Client details, languages and invoice versions vary across a firm’s work. Time approvals can delay billing and payroll preparation.', 'फर्म के काम में ग्राहक विवरण, भाषाएँ और इनवॉइस संस्करण अलग होते हैं। समय की मंज़ूरी में देरी से बिलिंग और पेरोल तैयारी रुक सकती है।'],
    approach: ['Set up each issuer’s business profile, make a separate client workspace where appropriate, and keep time and approval records organized by person and project.', 'हर जारीकर्ता की व्यवसाय प्रोफ़ाइल सेट करें, जहाँ उपयुक्त हो अलग ग्राहक कार्यस्थल बनाएँ, और समय व मंज़ूरी के रिकॉर्ड व्यक्ति और परियोजना के अनुसार रखें।'],
    outcomes: ['Fewer opportunities to mix business profiles and better visibility into work awaiting approval.', 'व्यवसाय प्रोफ़ाइल मिलने का कम जोखिम और मंज़ूरी के इंतज़ार वाले काम की बेहतर जानकारी।'],
    related: ['/products/finaveli', '/products/setu-track'],
  },
  'enterprise-technology': {
    title: ['Enterprise Technology', 'एंटरप्राइज़ टेक्नोलॉजी'],
    heading: ['Modernize without losing operational control.', 'संचालन पर नियंत्रण बनाए रखते हुए आधुनिकीकरण करें।'],
    description: ['Bring architecture, cloud modernization, IT service management and program execution together for complex technology changes.', 'जटिल तकनीकी बदलाव के लिए आर्किटेक्चर, क्लाउड आधुनिकीकरण, आईटी सेवा प्रबंधन और प्रोग्राम डिलीवरी को साथ लाएँ।'],
    challenges: ['Legacy systems, app dependencies and service obligations make major changes hard to coordinate.', 'पुरानी प्रणालियाँ, ऐप की निर्भरता और सेवा दायित्व बड़े बदलावों का समन्वय कठिन बनाते हैं।'],
    approach: ['Agree the operating model and release checkpoints, validate critical integrations, and coordinate rollout and adoption by wave.', 'संचालन मॉडल और रिलीज़ जाँच तय करें, महत्वपूर्ण एकीकरण सत्यापित करें, और हर चरण की शुरुआत व अपनाने का समन्वय करें।'],
    outcomes: ['More predictable migrations, clear escalation paths and documented ownership after go-live.', 'अधिक पूर्वानुमेय माइग्रेशन, स्पष्ट एस्केलेशन रास्ते और शुरुआत के बाद दर्ज ज़िम्मेदारी।'],
    related: ['/expertise/cloud-atlassian', '/expertise/program-delivery', '/expertise/applied-ai-automation'],
  },
};

export const indexes = {
  products: {
    title: labels.products,
    heading: ['Different challenges. One connected vision.', 'चुनौतियाँ अलग। दृष्टि एक।'],
    description: ['Purpose-built platforms for sales and trade, team collaboration, workforce operations and multilingual invoicing.', 'बिक्री और व्यापार, टीम सहयोग, कार्यबल संचालन और बहुभाषी इनवॉइस के लिए बनाए गए प्लेटफ़ॉर्म।'],
  },
  expertise: {
    title: labels.expertise,
    heading: ['Beyond software. Built for transformation.', 'सॉफ़्टवेयर से आगे। बदलाव के लिए तैयार।'],
    description: ['From cloud migration and architecture to applied AI and program delivery, we work with teams on technology changes that improve operations.', 'क्लाउड माइग्रेशन और आर्किटेक्चर से लेकर व्यावहारिक एआई और प्रोग्राम डिलीवरी तक, हम संचालन बेहतर बनाने वाले तकनीकी बदलावों पर टीमों के साथ काम करते हैं।'],
  },
  industries: {
    title: labels.industries,
    heading: ['Technology that understands your business.', 'ऐसी टेक्नोलॉजी जो आपके व्यवसाय को समझे।'],
    description: ['Industry expertise informs what we build, from packaging quotes and trade handoffs to multilingual invoices and enterprise migrations.', 'पैकेजिंग कोटेशन और व्यापार हस्तांतरण से बहुभाषी इनवॉइस और एंटरप्राइज़ माइग्रेशन तक, हम उद्योग की ज़रूरत को समझकर बनाते हैं।'],
  },
};

export const standalone = {
  company: {
    title: labels.company,
    heading: ["Technology that makes the next step clearer.", "टेक्नोलॉजी जो अगला कदम स्पष्ट करे।"],
    description: ["SETU means bridge. We help organizations deliver complex technology changes and build practical software that keeps work moving between people and systems.", "सेतु का अर्थ है पुल। हम संगठनों को जटिल तकनीकी बदलाव लागू करने में मदद करते हैं और ऐसा व्यावहारिक सॉफ़्टवेयर बनाते हैं जिससे लोगों और सिस्टम के बीच काम आगे बढ़ता रहे।"],
    sections: [
      { id: 'our-story', title: ['Our story', 'हमारी कहानी'], body: ["SETU grew out of experience in international trade, brand development and enterprise technology. Founder Ritesh Kapoor saw the same problem in each: even good systems leave gaps when work passes from one team to another. We started SETU to close those gaps, first by understanding the work as people do it, then by improving the systems they rely on.", "SETU की शुरुआत अंतरराष्ट्रीय व्यापार, ब्रांड विकास और एंटरप्राइज़ टेक्नोलॉजी के अनुभव से हुई। संस्थापक रितेश कपूर ने हर क्षेत्र में एक ही समस्या देखी: अच्छे सिस्टम में भी एक टीम से दूसरी टीम को काम सौंपते समय कमियाँ रह जाती हैं। SETU में हम पहले समझते हैं कि लोग वास्तव में काम कैसे करते हैं, फिर उन सिस्टम को बेहतर बनाते हैं जिन पर वे निर्भर हैं।"] },
      { id: 'leadership', title: ["From consulting to products", "परामर्श से उत्पादों तक"], body: ["Enterprise project work showed us where teams repeatedly lose time: re-entering details, chasing approvals and reconstructing decisions. SETU Tech carries those lessons into client engagements. We apply them in our own products too, from quote-to-order handoffs in SETU Flow to time approvals in SETU Track and invoicing in Finaveli.", "एंटरप्राइज़ परियोजनाओं में हमने देखा कि टीमों का समय बार-बार कहाँ जाता है: जानकारी दोबारा भरने, मंज़ूरी का पीछा करने और पुराने फ़ैसलों का संदर्भ ढूँढ़ने में। SETU Tech ग्राहकों की परियोजनाओं में इस सीख का उपयोग करता है। यही सीख हमारे उत्पादों में भी दिखती है: SETU Flow में कोटेशन से ऑर्डर तक, SETU Track में काम के घंटों की मंज़ूरी और Finaveli में इनवॉइस बनाना।"] },
      { id: 'mission-vision', title: ['Mission & vision', 'मिशन और दृष्टि'], body: ["Our mission is to make complex work easier to run. We design systems so the next person knows what was decided, who owns the next action and where to find the information. We want businesses to be able to grow across teams and borders without making everyday work harder.", "हमारा मिशन जटिल काम को संभालना आसान बनाना है। हम सिस्टम ऐसे बनाते हैं कि अगले व्यक्ति को पता हो कि क्या तय हुआ, अगले काम की ज़िम्मेदारी किसकी है और जानकारी कहाँ मिलेगी। हमारी दृष्टि है कि व्यवसाय अधिक टीमों और देशों में बढ़ सकें, बिना रोज़मर्रा का काम कठिन बनाए।"] },
      { id: 'values', title: ['How we work', 'हम कैसे काम करते हैं'], body: ["Observe how people work before changing their tools. Define who owns each handoff. Test the real workflow, including what happens when something goes wrong, before calling the work done.", "टूल बदलने से पहले देखें कि लोग काम कैसे करते हैं। तय करें कि हर बार काम सौंपने की ज़िम्मेदारी किसकी है। काम पूरा मानने से पहले असली प्रक्रिया जाँचें, यह भी कि कुछ ग़लत होने पर क्या होगा।"] },
    ],
    related: ['/products', '/expertise', '/innovation'],
  },
  innovation: {
    title: labels.innovation,
    heading: ['Intelligence. With purpose.', 'बुद्धिमत्ता। एक स्पष्ट उद्देश्य के साथ।'],
    description: ['Good automation makes a real decision easier or removes a step people should not have to repeat. That is where we start.', 'अच्छा स्वचालन किसी वास्तविक निर्णय को आसान बनाता है या ऐसा काम हटाता है जिसे बार-बार करने की ज़रूरत नहीं होनी चाहिए। हम वहीं से शुरू करते हैं।'],
    sections: [
      { id: 'setu-guru', title: ['SETU Guru', 'SETU Guru'], body: ['An AI capability inside the SETU ecosystem. In supported SETU Flow workspaces, Guru helps people find workflow guidance and ask questions using information their role can access. It is not a separate app and does not replace an approved quotation or a human decision.', 'SETU इकोसिस्टम की एआई क्षमता। समर्थित SETU Flow कार्यस्थलों में Guru कार्यप्रवाह की जानकारी खोजने और भूमिका के अनुसार उपलब्ध जानकारी पर सवाल पूछने में मदद करता है। यह अलग ऐप नहीं है और स्वीकृत कोटेशन या मानव निर्णय का विकल्प नहीं है।'] },
      { id: 'automation', title: ['Workflow automation', 'कार्यप्रवाह स्वचालन'], body: ['Reduce repeated entry and route work to the right person while keeping approvals visible. Start with one workflow and expand after the handoffs and exception paths work.', 'बार-बार डेटा भरना कम करें और मंज़ूरियाँ दिखाते हुए काम सही व्यक्ति तक पहुँचाएँ। एक कार्यप्रवाह से शुरू करें और हस्तांतरण व अपवादों की प्रक्रिया सही होने पर विस्तार करें।'] },
      { id: 'business-intelligence', title: ['Business intelligence', 'व्यवसाय विश्लेषण'], body: ['Define what a metric means, then connect it to the underlying work so teams can understand what changed and decide what to do next.', 'पहले मापदंड का मतलब तय करें, फिर उसे असली काम से जोड़ें ताकि टीम बदलाव समझकर अगला कदम तय कर सके।'] },
    ],
    related: ['/products/setu-flow', '/expertise/applied-ai-automation'],
  },
  solutions: {
    title: ['Solutions', 'समाधान'],
    heading: ['Start with the work that needs to get easier.', 'उस काम से शुरू करें जिसे आसान बनाना है।'],
    description: ['Explore solutions by industry, or find the right platform or consulting service for a specific operational challenge.', 'उद्योग के अनुसार समाधान देखें या किसी विशेष संचालन चुनौती के लिए सही प्लेटफ़ॉर्म या परामर्श सेवा खोजें।'],
    sections: [],
    related: ['/industries', '/products', '/expertise', '/case-studies'],
  },
  privacy: {
    title: ['Website privacy notice', 'वेबसाइट गोपनीयता सूचना'],
    heading: ['Website privacy notice', 'वेबसाइट गोपनीयता सूचना'],
    description: ['This notice covers the SETU Groups LLC corporate website. Individual SETU products can have their own privacy information.', 'यह सूचना SETU Groups LLC की कॉर्पोरेट वेबसाइट पर लागू है। अलग SETU उत्पादों की अपनी गोपनीयता जानकारी हो सकती है।'],
    sections: [
      { id: 'contact-data', title: ['Information you submit', 'आपकी भेजी हुई जानकारी'], body: ['If you email us, we use the information you choose to include to respond to your inquiry. The link opens your own email app; our site does not collect a form submission. Please do not email passwords, account numbers or confidential client data.', 'यदि आप हमें ईमेल करते हैं, तो हम आपके संदेश में दी गई जानकारी का इस्तेमाल आपकी पूछताछ का जवाब देने के लिए करते हैं। लिंक आपके अपने ईमेल ऐप में खुलता है; वेबसाइट कोई फ़ॉर्म नहीं लेती। ईमेल से पासवर्ड, खाता नंबर या गोपनीय ग्राहक डेटा न भेजें।'] },
      { id: 'site-operation', title: ['Running the site', 'वेबसाइट का संचालन'], body: ['Website hosting and security providers can process technical information such as request times and network addresses to deliver, troubleshoot and protect the site. The site may save your language and theme preferences in your browser.', 'होस्टिंग और सुरक्षा प्रदाता वेबसाइट चलाने, समस्या सुलझाने और सुरक्षा के लिए अनुरोध के समय और नेटवर्क पते जैसी तकनीकी जानकारी संसाधित कर सकते हैं। वेबसाइट आपकी भाषा और थीम की पसंद ब्राउज़र में सहेज सकती है।'] },
      { id: 'privacy-contact', title: ['Privacy questions', 'गोपनीयता के सवाल'], body: ['Contact SETU Groups LLC for questions about this notice or requests concerning information you submitted.', 'इस सूचना के सवालों या आपके भेजे हुए डेटा से जुड़े अनुरोधों के लिए SETU Groups LLC से संपर्क करें।'], email: true },
    ],
    related: ['/terms'],
  },
  terms: {
    title: ['Website terms', 'वेबसाइट की शर्तें'],
    heading: ['Website terms', 'वेबसाइट की शर्तें'],
    description: ['These terms relate to the SETU Groups LLC corporate website, not a separate purchase, software license or consulting engagement.', 'ये शर्तें SETU Groups LLC की कॉर्पोरेट वेबसाइट से संबंधित हैं, अलग खरीद, सॉफ़्टवेयर लाइसेंस या परामर्श समझौते से नहीं।'],
    sections: [
      { id: 'site-information', title: ['Information on this site', 'इस वेबसाइट की जानकारी'], body: ['Product and service descriptions are informational. Availability, pricing and engagement terms are confirmed separately. Submitting an inquiry does not create a purchase, subscription or services agreement.', 'उत्पाद और सेवाओं के विवरण जानकारी के लिए हैं। उपलब्धता, मूल्य और समझौते की शर्तें अलग से तय होती हैं। पूछताछ भेजने से खरीद, सदस्यता या सेवा समझौता नहीं बनता।'] },
      { id: 'acceptable-use', title: ['Using this site', 'वेबसाइट का उपयोग'], body: ['Use the site lawfully. Do not interfere with its operation, try to access restricted areas without authorization or submit someone else’s confidential information without permission.', 'वेबसाइट का उपयोग कानून के अनुसार करें। इसके संचालन में बाधा न डालें, बिना अनुमति प्रतिबंधित हिस्सों में पहुँचने की कोशिश न करें और किसी दूसरे की गोपनीय जानकारी बिना अनुमति न भेजें।'] },
      { id: 'links', title: ['Linked services', 'लिंक की गई सेवाएँ'], body: ['A product or external website may have separate terms and privacy information. Contact SETU Groups LLC with questions about the corporate website.', 'किसी उत्पाद या बाहरी वेबसाइट की अलग शर्तें और गोपनीयता जानकारी हो सकती है। कॉर्पोरेट वेबसाइट के सवालों के लिए SETU Groups LLC से संपर्क करें।'], email: true },
    ],
    related: ['/privacy'],
  },
  newsroom: {
    title: labels.newsroom,
    heading: ['Ideas for the work ahead.', 'आगे के काम के लिए विचार।'],
    description: ['Perspectives from the SETU ecosystem on software, industry workflows and enterprise change.', 'सॉफ़्टवेयर, उद्योग कार्यप्रवाह और एंटरप्राइज़ बदलाव पर SETU इकोसिस्टम के विचार।'],
    sections: [
      { id: 'better-quote-handoff', title: ['A better quote handoff starts with the specification', 'बेहतर कोटेशन हस्तांतरण विनिर्देश से शुरू होता है'], body: ['Keep dimensions, materials and quantities alongside the quote versions and approvals that use them. The person opening the order should not need to reconstruct what the customer accepted.', 'आकार, सामग्री और मात्रा को उनके कोटेशन संस्करणों और मंज़ूरियों के साथ रखें। ऑर्डर खोलने वाले व्यक्ति को ग्राहक की मंज़ूरी का विवरण फिर से नहीं जुटाना चाहिए।'] },
      { id: 'offline-invoicing', title: ['What offline-first invoicing means in practice', 'ऑफ़लाइन इनवॉइस का व्यावहारिक मतलब'], body: ['Working offline is useful when connectivity varies. An invoice file and a restorable data backup serve different purposes: keep both, and verify that you can restore the backup before you rely on it.', 'बदलती कनेक्टिविटी में ऑफ़लाइन काम उपयोगी है। इनवॉइस फ़ाइल और बहाल करने योग्य डेटा बैकअप के उद्देश्य अलग हैं: दोनों रखें और भरोसा करने से पहले बैकअप बहाल करके देखें।'] },
      { id: 'migration-readiness', title: ['Move technology when the work is ready', 'काम तैयार होने पर टेक्नोलॉजी बदलें'], body: ['A successful migration is more than a record count. Check real approvals, automations and support handoffs with the people who rely on them before cutover.', 'सफल माइग्रेशन केवल रिकॉर्ड की गिनती नहीं है। स्विचओवर से पहले उन लोगों के साथ असली मंज़ूरियाँ, स्वचालन और सहायता हस्तांतरण जाँचें जो उन पर निर्भर हैं।'] },
    ],
    related: ['/products/setu-flow', '/products/finaveli', '/expertise/cloud-atlassian'],
  },
};

export const useCases = {
  'workforce-ops-visibility': {
    title: ['From submitted time to approved payroll records', 'जमा किए गए समय से स्वीकृत पेरोल रिकॉर्ड तक'],
    heading: ['From submitted time to approved payroll records', 'जमा किए गए समय से स्वीकृत पेरोल रिकॉर्ड तक'],
    description: ['An illustrative workflow for a services business with a mixed team of employees and contractors.', 'कर्मचारियों और ठेकेदारों की मिश्रित टीम वाले सेवा व्यवसाय का एक उदाहरण।'],
    eyebrow: ['Illustrative use case', 'उपयोग का उदाहरण'],
    challenges: ['Time came in through several channels, and finance did not know which entries managers had approved.', 'समय की जानकारी कई माध्यमों से आती थी और वित्त टीम को नहीं पता था कि प्रबंधकों ने किन प्रविष्टियों को मंज़ूरी दी।'],
    approach: ['Capture time by person and project, have managers review the period, and export approved entries for payroll preparation.', 'व्यक्ति और परियोजना के अनुसार समय दर्ज करें, प्रबंधकों से अवधि की समीक्षा कराएँ और पेरोल तैयारी के लिए स्वीकृत प्रविष्टियाँ निर्यात करें।'],
    outcomes: ['Finance has an approved set of records and can return questions to the right person without recreating the full timesheet.', 'वित्त टीम के पास स्वीकृत रिकॉर्ड होते हैं और वह पूरी टाइमशीट दोबारा बनाए बिना सही व्यक्ति से सवाल पूछ सकती है।'],
    related: ['/products/setu-track', '/industries/accounting-professional-services'],
  },
  'trade-crm-control': {
    title: ['From trade-show contact to quotation and order', 'ट्रेड शो के संपर्क से कोटेशन और ऑर्डर तक'],
    heading: ['From trade-show contact to quotation and order', 'ट्रेड शो के संपर्क से कोटेशन और ऑर्डर तक'],
    description: ['An illustrative workflow for a trade team handling new buyers and repeat business across markets.', 'कई बाज़ारों में नए खरीदार और दोबारा होने वाली बिक्री सँभालने वाली व्यापार टीम का एक उदाहरण।'],
    eyebrow: ['Illustrative use case', 'उपयोग का उदाहरण'],
    challenges: ['Meeting notes, buyer requirements and quotes were tracked separately, leaving gaps when one person handed work to another.', 'मीटिंग नोट, खरीदार की ज़रूरत और कोटेशन अलग रखे जाते थे, जिससे काम हस्तांतरण के समय जानकारी छूट जाती थी।'],
    approach: ['Link the contact and meeting to the lead, record requirements, and carry the accepted quote version through to the order.', 'संपर्क और मीटिंग को लीड से जोड़ें, ज़रूरतें दर्ज करें और स्वीकार किए गए कोटेशन संस्करण को ऑर्डर तक रखें।'],
    outcomes: ['The next person can see who was promised what, and which follow-up or approval is due.', 'अगले व्यक्ति को दिखता है कि किससे क्या वादा हुआ और कौन सा फ़ॉलो-अप या मंज़ूरी बाकी है।'],
    related: ['/products/setu-flow', '/industries/global-trade'],
  },
};

indexes['case-studies'] = {
  title: labels.useCases,
  heading: ['See how the work could flow.', 'देखें काम कैसे आगे बढ़ सकता है।'],
  description: ['These examples illustrate workflows, not reported customer results or case studies.', 'ये उदाहरण कार्यप्रवाह समझाते हैं; ये किसी ग्राहक के नतीजे या केस स्टडी नहीं हैं।'],
};

export const groups = { products, expertise, industries, 'case-studies': useCases };

export function getPage(path) {
  const [group, slug] = path.split('/').filter(Boolean);
  return slug ? groups[group]?.[slug] : indexes[group] ?? standalone[group];
}
