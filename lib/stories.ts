import type { L } from "./i18n";

export type Story = {
  statement: L;
  before: L[];
  after: L[];
  faqs: { q: L; a: L }[];
};

/** Content for the shared solution page template. SchoolDesk has its own long page. */
export const stories: Record<string, Story> = {
  approveflow: {
    statement: {
      en: "Work moves at the speed of the slowest approval. ApproveFlow gives every document a clear path and every person a clear role.",
      ur: "کام سب سے سست منظوری کی رفتار سے چلتا ہے۔ اپروو فلو ہر دستاویز کو واضح راستہ اور ہر فرد کو واضح کردار دیتا ہے۔",
    },
    before: [
      { en: "Documents lost in email threads", ur: "دستاویزات ای میل کی لڑیوں میں گم" },
      { en: "Approvals waiting in someone's inbox", ur: "منظوریاں کسی کے ان باکس میں رکی ہوئی" },
      { en: "No clear record of who approved what", ur: "کس نے کیا منظور کیا، اس کا واضح ریکارڈ نہیں" },
    ],
    after: [
      { en: "Every document stored in one place", ur: "ہر دستاویز ایک ہی جگہ محفوظ" },
      { en: "Approvals routed automatically to the right person", ur: "منظوریاں خودکار طور پر درست فرد تک" },
      { en: "A full trail of every decision", ur: "ہر فیصلے کا مکمل ریکارڈ" },
    ],
    faqs: [
      {
        q: { en: "Can we set different permissions for each team?", ur: "کیا ہم ہر ٹیم کے لیے الگ اجازتیں رکھ سکتے ہیں؟" },
        a: { en: "Yes. Users, roles and permissions are managed centrally, so people only see what they should.", ur: "جی ہاں۔ صارفین، کردار اور اجازتیں مرکزی طور پر منظم ہوتی ہیں، اس لیے لوگ صرف وہی دیکھتے ہیں جو انہیں دیکھنا چاہیے۔" },
      },
      {
        q: { en: "Do people get notified when something needs them?", ur: "کیا کام آنے پر لوگوں کو اطلاع ملتی ہے؟" },
        a: { en: "Yes. Real-time notifications tell people when an approval or task needs their attention.", ur: "جی ہاں۔ فوری اطلاعات بتاتی ہیں کہ کب کسی منظوری یا ٹاسک کو ان کی توجہ چاہیے۔" },
      },
    ],
  },

  lessonbook: {
    statement: {
      en: "Learning to drive is a big step. LessonBook helps learners find the right instructor, and helps schools run every lesson smoothly.",
      ur: "ڈرائیونگ سیکھنا ایک بڑا قدم ہے۔ لیسن بک سیکھنے والوں کو درست انسٹرکٹر ڈھونڈنے اور اسکولوں کو ہر سبق آسانی سے چلانے میں مدد دیتا ہے۔",
    },
    before: [
      { en: "Calling around to find an instructor", ur: "انسٹرکٹر کی تلاش میں جگہ جگہ فون" },
      { en: "Paper schedules and double bookings", ur: "کاغذی شیڈول اور دہری بکنگ" },
      { en: "Vehicle and licence records kept in different places", ur: "گاڑیوں اور لائسنس کا ریکارڈ الگ الگ جگہوں پر" },
    ],
    after: [
      { en: "Learners book lessons and track milestones", ur: "سیکھنے والے اسباق بک کرتے اور سنگ میل ٹریک کرتے ہیں" },
      { en: "Smart scheduling for instructors", ur: "انسٹرکٹرز کے لیے سمارٹ شیڈولنگ" },
      { en: "Fleet, licence and billing managed in one platform", ur: "گاڑیاں، لائسنس اور بلنگ ایک پلیٹ فارم میں" },
    ],
    faqs: [
      {
        q: { en: "Who can use LessonBook?", ur: "لیسن بک کون استعمال کر سکتا ہے؟" },
        a: { en: "Learners, instructors, driving schools and fleet managers each get the tools they need.", ur: "سیکھنے والوں، انسٹرکٹرز، ڈرائیونگ اسکولوں اور فلیٹ مینیجرز میں سے ہر ایک کو اپنی ضرورت کے ٹولز ملتے ہیں۔" },
      },
      {
        q: { en: "Can driving schools manage their vehicles?", ur: "کیا ڈرائیونگ اسکول اپنی گاڑیاں سنبھال سکتے ہیں؟" },
        a: { en: "Yes. You can track maintenance, licences and insurance for every vehicle.", ur: "جی ہاں۔ آپ ہر گاڑی کی مینٹیننس، لائسنس اور انشورنس ٹریک کر سکتے ہیں۔" },
      },
    ],
  },

  leadchat: {
    statement: {
      en: "Every visitor to your website is a possible customer. LeadChat answers them straight away and makes sure good leads are never lost.",
      ur: "آپ کی ویب سائٹ کا ہر وزیٹر ممکنہ گاہک ہے۔ لیڈ چیٹ انہیں فوراً جواب دیتا ہے اور اچھی لیڈز ضائع نہیں ہونے دیتا۔",
    },
    before: [
      { en: "Visitors leave without ever getting a reply", ur: "وزیٹرز جواب ملے بغیر چلے جاتے ہیں" },
      { en: "Leads sorted by hand and followed up late", ur: "لیڈز ہاتھ سے چھانٹی جاتی ہیں اور فالو اپ دیر سے" },
      { en: "No clear view of the sales pipeline", ur: "سیلز پائپ لائن کا واضح منظر نہیں" },
    ],
    after: [
      { en: "A chatbot greets and helps visitors instantly", ur: "چیٹ بوٹ وزیٹرز کو فوراً خوش آمدید کہتا اور مدد دیتا ہے" },
      { en: "Leads captured and scored automatically", ur: "لیڈز خودکار طور پر حاصل اور اسکور ہوتی ہیں" },
      { en: "Follow-ups sent for you, pipeline in one dashboard", ur: "فالو اپ آپ کے لیے بھیجے جاتے ہیں، پائپ لائن ایک ڈیش بورڈ میں" },
    ],
    faqs: [
      {
        q: { en: "What does the chatbot do?", ur: "چیٹ بوٹ کیا کرتا ہے؟" },
        a: { en: "It talks to your website visitors, answers their questions, captures their details and scores the lead.", ur: "یہ آپ کی ویب سائٹ کے وزیٹرز سے بات کرتا ہے، ان کے سوالات کے جواب دیتا ہے، ان کی تفصیلات حاصل کرتا ہے اور لیڈ کو اسکور کرتا ہے۔" },
      },
      {
        q: { en: "Can it follow up with leads?", ur: "کیا یہ لیڈز کا فالو اپ کر سکتا ہے؟" },
        a: { en: "Yes. Automated follow-ups keep the conversation moving until the lead is ready to convert.", ur: "جی ہاں۔ خودکار فالو اپ گفتگو کو آگے بڑھاتے رہتے ہیں یہاں تک کہ لیڈ کنورٹ ہونے کے لیے تیار ہو جائے۔" },
      },
    ],
  },

  saledesk: {
    statement: {
      en: "A shop runs on small moments: a sale, a stock count, a regular customer. SaleDesk keeps them all connected.",
      ur: "دکان چھوٹے لمحوں پر چلتی ہے: ایک فروخت، اسٹاک کی گنتی، ایک مستقل گاہک۔ سیل ڈیسک ان سب کو جوڑے رکھتا ہے۔",
    },
    before: [
      { en: "Stock counted by hand and often wrong", ur: "اسٹاک ہاتھ سے گنا جاتا ہے اور اکثر غلط ہوتا ہے" },
      { en: "Sales totals known only at closing time", ur: "فروخت کا مجموعہ صرف بند کرتے وقت معلوم ہوتا ہے" },
      { en: "Regular customers treated like strangers", ur: "مستقل گاہکوں سے اجنبیوں جیسا سلوک" },
    ],
    after: [
      { en: "Inventory updated in real time with every sale", ur: "ہر فروخت کے ساتھ انوینٹری فوری اپ ڈیٹ" },
      { en: "Live sales analytics through the day", ur: "پورے دن لائیو سیلز تجزیات" },
      { en: "Customer records and orders in one system", ur: "کسٹمر ریکارڈ اور آرڈرز ایک سسٹم میں" },
    ],
    faqs: [
      {
        q: { en: "Can I see sales as they happen?", ur: "کیا میں فروخت ہوتے ہی دیکھ سکتا ہوں؟" },
        a: { en: "Yes. Real-time analytics show today's sales, orders and top products.", ur: "جی ہاں۔ فوری تجزیات آج کی فروخت، آرڈرز اور مقبول مصنوعات دکھاتے ہیں۔" },
      },
      {
        q: { en: "Does it manage inventory?", ur: "کیا یہ انوینٹری سنبھالتا ہے؟" },
        a: { en: "Yes. Inventory updates in real time and low-stock items are flagged.", ur: "جی ہاں۔ انوینٹری فوری اپ ڈیٹ ہوتی ہے اور کم اسٹاک والی اشیاء کی نشاندہی ہوتی ہے۔" },
      },
    ],
  },

  smartinvoice: {
    statement: {
      en: "Getting paid starts with a clear invoice. Smart Invoice numbers them, formats the currency and shows what is still owed.",
      ur: "ادائیگی کی شروعات واضح انوائس سے ہوتی ہے۔ سمارٹ انوائس انہیں نمبر دیتا ہے، کرنسی درست لکھتا ہے اور بقایا رقم دکھاتا ہے۔",
      es: "Cobrar empieza con una factura clara. Smart Invoice las numera, da formato a la moneda y muestra lo que aún se debe.",
      nl: "Betaald krijgen begint met een duidelijke factuur. Smart Invoice nummert ze, zet de valuta goed en toont wat nog open staat.",
      ar: "يبدأ التحصيل بفاتورة واضحة. يرقّم Smart Invoice الفواتير وينسّق العملة ويُظهر ما لا يزال مستحقًا.",
    },
    before: [
      {
        en: "Invoices typed into documents, numbers repeated or skipped",
        ur: "دستاویزات میں ہاتھ سے لکھی انوائس، نمبر دہرائے یا چھوٹے ہوئے",
        es: "Facturas escritas en documentos, con números repetidos u omitidos",
        nl: "Facturen getypt in documenten, nummers dubbel of overgeslagen",
        ar: "فواتير تُكتب في مستندات بأرقام مكررة أو متخطاة",
      },
      {
        en: "Foreign clients and currencies handled by hand",
        ur: "بیرونی گاہک اور کرنسیاں ہاتھ سے سنبھالنا",
        es: "Clientes y monedas del extranjero gestionados a mano",
        nl: "Buitenlandse klanten en valuta's met de hand verwerkt",
        ar: "التعامل يدويًا مع العملاء والعملات الأجنبية",
      },
      {
        en: "No quick answer to who has paid and who has not",
        ur: "کس نے ادائیگی کی اور کس نے نہیں، اس کا فوری جواب نہیں",
        es: "Sin una respuesta rápida a quién ha pagado y quién no",
        nl: "Geen snel antwoord op wie betaald heeft en wie niet",
        ar: "لا إجابة سريعة عمّن دفع ومن لم يدفع",
      },
    ],
    after: [
      {
        en: "Every invoice numbered automatically, in order",
        ur: "ہر انوائس خود بخود ترتیب سے نمبر پاتی ہے",
        es: "Cada factura numerada automáticamente y en orden",
        nl: "Elke factuur automatisch en in volgorde genummerd",
        ar: "كل فاتورة تُرقَّم تلقائيًا وبالترتيب",
      },
      {
        en: "Eight currencies, formatted correctly",
        ur: "آٹھ کرنسیاں، درست فارمیٹ کے ساتھ",
        es: "Ocho monedas, con el formato correcto",
        nl: "Acht valuta's, correct opgemaakt",
        ar: "ثماني عملات بتنسيق صحيح",
      },
      {
        en: "Revenue and pending invoices on a live dashboard",
        ur: "آمدنی اور زیر التوا انوائس لائیو ڈیش بورڈ پر",
        es: "Ingresos y facturas pendientes en un panel en vivo",
        nl: "Omzet en openstaande facturen op een live dashboard",
        ar: "الإيرادات والفواتير المعلّقة على لوحة مباشرة",
      },
    ],
    faqs: [
      {
        q: {
          en: "Which currencies can I bill in?",
          ur: "میں کن کرنسیوں میں بل بھیج سکتا ہوں؟",
          es: "¿En qué monedas puedo facturar?",
          nl: "In welke valuta's kan ik factureren?",
          ar: "بأي عملات يمكنني إصدار الفواتير؟",
        },
        a: {
          en: "PKR, USD, AUD, EUR, GBP, AED, INR and SAR, formatted automatically.",
          ur: "پاکستانی روپیہ، امریکی ڈالر، آسٹریلین ڈالر، یورو، پاؤنڈ، درہم، بھارتی روپیہ اور سعودی ریال، خودکار فارمیٹ کے ساتھ۔",
          es: "PKR, USD, AUD, EUR, GBP, AED, INR y SAR, con formato automático.",
          nl: "PKR, USD, AUD, EUR, GBP, AED, INR en SAR, automatisch opgemaakt.",
          ar: "PKR وUSD وAUD وEUR وGBP وAED وINR وSAR، بتنسيق تلقائي.",
        },
      },
      {
        q: {
          en: "Can my team use it with different access?",
          ur: "کیا میری ٹیم مختلف رسائی کے ساتھ اسے استعمال کر سکتی ہے؟",
          es: "¿Mi equipo puede usarlo con distintos accesos?",
          nl: "Kan mijn team het met verschillende toegangsrechten gebruiken?",
          ar: "هل يمكن لفريقي استخدامه بصلاحيات مختلفة؟",
        },
        a: {
          en: "Yes. Access is role based and an activity log records what each person did.",
          ur: "جی ہاں۔ رسائی کردار کی بنیاد پر ہوتی ہے اور سرگرمی لاگ ہر فرد کے کام کو درج کرتا ہے۔",
          es: "Sí. El acceso depende del rol y un registro de actividad anota lo que hizo cada persona.",
          nl: "Ja. Toegang is rolgebaseerd en een activiteitenlogboek legt vast wat iedereen deed.",
          ar: "نعم. الوصول قائم على الأدوار، وسجل النشاط يدوّن ما فعله كل شخص.",
        },
      },
    ],
  },

  shortenurl: {
    statement: {
      en: "A link is only useful if people open it. Shorten URL makes links easy to share and shows you what happens next.",
      ur: "لنک تب ہی کارآمد ہے جب لوگ اسے کھولیں۔ شارٹن یو آر ایل لنکس کو شیئر کرنا آسان بناتا ہے اور دکھاتا ہے کہ اس کے بعد کیا ہوتا ہے۔",
      es: "Un enlace solo sirve si la gente lo abre. Shorten URL facilita compartirlos y le muestra qué ocurre después.",
      nl: "Een link is alleen nuttig als mensen hem openen. Shorten URL maakt links makkelijk deelbaar en laat zien wat er daarna gebeurt.",
      ar: "لا يفيد الرابط إلا إذا فتحه الناس. يجعل Shorten URL مشاركة الروابط سهلة ويُريك ما يحدث بعد ذلك.",
    },
    before: [
      {
        en: "Long, messy links that break in messages and print",
        ur: "لمبے اور بے ترتیب لنکس جو پیغامات اور پرنٹ میں خراب ہو جاتے ہیں",
        es: "Enlaces largos y desordenados que se rompen en mensajes e impresos",
        nl: "Lange, rommelige links die kapotgaan in berichten en drukwerk",
        ar: "روابط طويلة وفوضوية تتعطل في الرسائل والمطبوعات",
      },
      {
        en: "No idea who clicked or where they came from",
        ur: "کچھ معلوم نہیں کہ کس نے کلک کیا اور وہ کہاں سے آیا",
        es: "Ni idea de quién hizo clic ni de dónde venía",
        nl: "Geen idee wie er klikte en waar diegene vandaan kwam",
        ar: "لا فكرة عمّن نقر ومن أين جاء",
      },
      {
        en: "Links that stay live long after a campaign ends",
        ur: "ایسے لنکس جو مہم ختم ہونے کے بہت بعد بھی چلتے رہتے ہیں",
        es: "Enlaces que siguen activos mucho después de acabar la campaña",
        nl: "Links die nog lang actief blijven nadat een campagne is afgelopen",
        ar: "روابط تظل فعّالة طويلًا بعد انتهاء الحملة",
      },
    ],
    after: [
      {
        en: "Short links and a QR code for every one",
        ur: "مختصر لنکس اور ہر ایک کے لیے کیو آر کوڈ",
        es: "Enlaces cortos y un código QR para cada uno",
        nl: "Korte links en een QR-code bij elke link",
        ar: "روابط قصيرة ورمز QR لكل رابط",
      },
      {
        en: "Clicks by country, city, device, browser and source",
        ur: "ملک، شہر، ڈیوائس، براؤزر اور ذریعے کے مطابق کلکس",
        es: "Clics por país, ciudad, dispositivo, navegador y origen",
        nl: "Klikken per land, stad, apparaat, browser en bron",
        ar: "النقرات حسب الدولة والمدينة والجهاز والمتصفح والمصدر",
      },
      {
        en: "Expiry dates that switch a link off on time",
        ur: "میعاد کی تاریخیں جو لنک کو وقت پر بند کر دیتی ہیں",
        es: "Fechas de caducidad que desactivan un enlace a tiempo",
        nl: "Vervaldatums die een link op tijd uitschakelen",
        ar: "تواريخ انتهاء تُوقف الرابط في موعده",
      },
    ],
    faqs: [
      {
        q: {
          en: "Can I use my own domain?",
          ur: "کیا میں اپنا ڈومین استعمال کر سکتا ہوں؟",
          es: "¿Puedo usar mi propio dominio?",
          nl: "Kan ik mijn eigen domein gebruiken?",
          ar: "هل يمكنني استخدام نطاقي الخاص؟",
        },
        a: {
          en: "Yes. Custom domains let you share branded links.",
          ur: "جی ہاں۔ حسب ضرورت ڈومین سے آپ برانڈڈ لنکس شیئر کر سکتے ہیں۔",
          es: "Sí. Los dominios personalizados le permiten compartir enlaces con su marca.",
          nl: "Ja. Met eigen domeinen deelt u links onder uw eigen merk.",
          ar: "نعم. تتيح لك النطاقات المخصصة مشاركة روابط تحمل علامتك.",
        },
      },
      {
        q: {
          en: "What can I see about each click?",
          ur: "ہر کلک کے بارے میں میں کیا دیکھ سکتا ہوں؟",
          es: "¿Qué puedo ver de cada clic?",
          nl: "Wat kan ik zien van elke klik?",
          ar: "ماذا يمكنني أن أرى عن كل نقرة؟",
        },
        a: {
          en: "Country, city, device, browser, operating system and where the visitor came from.",
          ur: "ملک، شہر، ڈیوائس، براؤزر، آپریٹنگ سسٹم اور وزیٹر کہاں سے آیا۔",
          es: "País, ciudad, dispositivo, navegador, sistema operativo y de dónde llegó el visitante.",
          nl: "Land, stad, apparaat, browser, besturingssysteem en waar de bezoeker vandaan kwam.",
          ar: "الدولة والمدينة والجهاز والمتصفح ونظام التشغيل ومن أين جاء الزائر.",
        },
      },
    ],
  },

  influnexa: {
    statement: {
      en: "The right voice makes a message land. Influnexa helps you find that person, check their real reach and hire them with a signed agreement.",
      ur: "درست آواز پیغام کو اثر دیتی ہے۔ انفلونیکسا آپ کو وہ شخص تلاش کرنے، اس کی اصل رسائی جانچنے اور دستخط شدہ معاہدے کے ساتھ ہائر کرنے میں مدد دیتا ہے۔",
      ar: "الصوت المناسب يجعل الرسالة تصل. يساعدك إنفلونيكسا على إيجاد هذا الشخص والتحقق من وصوله الحقيقي وتوظيفه باتفاقية موقّعة.",
    },
    before: [
      { en: "Hunting for creators across many apps and spreadsheets", ur: "کئی ایپس اور اسپریڈ شیٹس میں کرییٹرز کی تلاش", ar: "البحث عن صنّاع المحتوى عبر تطبيقات وجداول كثيرة" },
      { en: "Follower numbers you cannot trust", ur: "فالوورز کے ایسے اعداد جن پر بھروسا نہیں", ar: "أعداد متابعين لا يمكن الوثوق بها" },
      { en: "Deals agreed in chat with nothing in writing", ur: "چیٹ میں طے ہونے والے سودے، تحریری کچھ نہیں", ar: "اتفاقات تتم في الدردشة دون أي توثيق مكتوب" },
    ],
    after: [
      { en: "One search by industry, country, language and reach", ur: "صنعت، ملک، زبان اور رسائی کے مطابق ایک ہی تلاش", ar: "بحث واحد حسب المجال والدولة واللغة والوصول" },
      { en: "Verified profiles with real reach and open sources", ur: "تصدیق شدہ پروفائلز، اصل رسائی اور کھلے ذرائع کے ساتھ", ar: "ملفات موثّقة بوصول حقيقي ومصادر معلنة" },
      { en: "Milestone agreements signed online, with terms locked", ur: "آن لائن دستخط شدہ مائل اسٹون معاہدے، شرائط لاک", ar: "اتفاقيات مراحل موقّعة إلكترونيًا مع تثبيت الشروط" },
    ],
    faqs: [
      {
        q: { en: "How is a profile verified?", ur: "پروفائل کی تصدیق کیسے ہوتی ہے؟", ar: "كيف يتم التحقق من الملف؟" },
        a: { en: "The person claims the profile, receives a 6-digit code on one of their official accounts, and an admin approves it once they enter the code.", ur: "شخص پروفائل کلیم کرتا ہے، اپنے کسی سرکاری اکاؤنٹ پر 6 ہندسوں کا کوڈ پاتا ہے، اور کوڈ درج کرنے کے بعد ایڈمن منظوری دیتا ہے۔", ar: "يطالب الشخص بالملف ويتلقى رمزًا من 6 أرقام على أحد حساباته الرسمية، ثم يوافق المشرف بعد إدخال الرمز." },
      },
      {
        q: { en: "Is it free to join?", ur: "کیا شامل ہونا مفت ہے؟", ar: "هل الانضمام مجاني؟" },
        a: { en: "Creating an account and a profile is free.", ur: "اکاؤنٹ اور پروفائل بنانا مفت ہے۔", ar: "إنشاء حساب وملف شخصي مجاني." },
      },
      {
        q: { en: "How does hiring work?", ur: "ہائرنگ کیسے کام کرتی ہے؟", ar: "كيف يتم التوظيف؟" },
        a: { en: "A verified business sends a hire request. When the talent accepts, both sides see each other's contact details and can draft an agreement with milestones.", ur: "تصدیق شدہ کاروبار ہائر درخواست بھیجتا ہے۔ ٹیلنٹ قبول کرے تو دونوں فریق ایک دوسرے کی رابطہ تفصیلات دیکھتے ہیں اور مائل اسٹونز کے ساتھ معاہدہ تیار کر سکتے ہیں۔", ar: "ترسل شركة موثّقة طلب توظيف. عند قبول الموهبة يرى الطرفان بيانات التواصل ويمكنهما صياغة اتفاقية بمراحل." },
      },
      {
        q: { en: "Can a manager work for a creator?", ur: "کیا مینیجر کسی کرییٹر کے لیے کام کر سکتا ہے؟", ar: "هل يمكن لمدير أن يعمل لصالح صانع محتوى؟" },
        a: { en: "Yes. A verified manager can request to represent a creator, and the creator chooses what the manager may do.", ur: "جی ہاں۔ تصدیق شدہ مینیجر کسی کرییٹر کی نمائندگی کی درخواست کر سکتا ہے، اور کرییٹر طے کرتا ہے کہ مینیجر کیا کر سکتا ہے۔", ar: "نعم. يمكن لمدير موثّق طلب تمثيل صانع محتوى، ويحدد الصانع ما يُسمح للمدير بفعله." },
      },
    ],
  },

  medcodex: {
    statement: {
      en: "Behind every code is a patient's record and a clinician's time. MedCodeX helps teams find the right answer faster.",
      ur: "ہر کوڈ کے پیچھے مریض کا ریکارڈ اور معالج کا وقت ہے۔ میڈ کوڈ ایکس ٹیموں کو درست جواب جلد تلاش کرنے میں مدد دیتا ہے۔",
    },
    before: [
      { en: "Searching long policy documents for answers", ur: "جوابات کے لیے طویل پالیسی دستاویزات میں تلاش" },
      { en: "Drafting physician queries from scratch", ur: "فزیشن کوئریز شروع سے لکھنا" },
      { en: "Coding decisions that take hours", ur: "کوڈنگ کے فیصلے جن میں گھنٹے لگتے ہیں" },
    ],
    after: [
      { en: "Policy research in plain language", ur: "سادہ زبان میں پالیسی ریسرچ" },
      { en: "Compliant physician query drafts in seconds", ur: "مستند فزیشن کوئری کے مسودے سیکنڈوں میں" },
      { en: "AI suggestions your coders review and approve", ur: "اے آئی کی تجاویز جنہیں آپ کے کوڈرز جانچ کر منظور کرتے ہیں" },
    ],
    faqs: [
      {
        q: { en: "Does the AI replace our coders?", ur: "کیا اے آئی ہمارے کوڈرز کی جگہ لے لیتا ہے؟" },
        a: { en: "No. It assists your coding and documentation teams, who review and make the final decision.", ur: "نہیں۔ یہ آپ کی کوڈنگ اور ڈاکومنٹیشن ٹیموں کی مدد کرتا ہے، جو جائزہ لے کر آخری فیصلہ کرتی ہیں۔" },
      },
      {
        q: { en: "How do users sign in?", ur: "صارفین سائن ان کیسے کرتے ہیں؟" },
        a: { en: "Accounts are created and managed by administrators, so access stays controlled.", ur: "اکاؤنٹس ایڈمنسٹریٹرز بناتے اور سنبھالتے ہیں، اس لیے رسائی کنٹرول میں رہتی ہے۔" },
      },
    ],
  },

  factorydesk: {
    statement: {
      en: "A factory runs on small numbers: a bag sold, a batch made, a cheque due. FactoryDesk keeps every one of them in the right place.",
      ur: "فیکٹری چھوٹے چھوٹے اعداد پر چلتی ہے: ایک بوری فروخت ہوئی، ایک بیچ بنا، ایک چیک واجب الادا ہے۔ فیکٹری ڈیسک ہر عدد کو درست جگہ پر رکھتا ہے۔",
      ar: "يعمل المصنع بأرقام صغيرة: كيس بِيع ودفعة أُنتجت وشيك مستحق. يحفظ فاكتوري ديسك كل رقم منها في مكانها الصحيح.",
    },
    before: [
      { en: "Invoices, stock and cash kept in separate registers", ur: "انوائس، اسٹاک اور نقد الگ الگ رجسٹروں میں", ar: "الفواتير والمخزون والنقد في دفاتر منفصلة" },
      { en: "Waiting for month end to know who owes what", ur: "کس پر کتنا واجب ہے، یہ جاننے کے لیے مہینے کے اختتام کا انتظار", ar: "انتظار نهاية الشهر لمعرفة من عليه كم" },
      { en: "Salaries worked out by hand every month", ur: "ہر ماہ ہاتھ سے تنخواہ کا حساب", ar: "حساب الرواتب يدويًا كل شهر" },
    ],
    after: [
      { en: "One system for sales, stock, production and accounts", ur: "سیلز، اسٹاک، پروڈکشن اور حسابات کے لیے ایک نظام", ar: "نظام واحد للمبيعات والمخزون والإنتاج والحسابات" },
      { en: "Party ledgers and receivables always up to date", ur: "پارٹی لیجر اور وصولیاں ہمیشہ تازہ", ar: "دفاتر الأطراف والذمم محدّثة دائمًا" },
      { en: "Salary sheets ready to print, with advances and deductions", ur: "ایڈوانس اور کٹوتیوں کے ساتھ پرنٹ کے لیے تیار تنخواہ شیٹس", ar: "كشوف رواتب جاهزة للطباعة مع السلف والخصومات" },
    ],
    faqs: [
      {
        q: { en: "Can we correct an invoice after it is issued?", ur: "کیا جاری ہونے کے بعد انوائس درست ہو سکتا ہے؟", ar: "هل يمكن تصحيح الفاتورة بعد إصدارها؟" },
        a: { en: "Yes. The old invoice is cancelled and a new one is issued, and the price difference is recorded automatically, so the books always match.", ur: "جی ہاں۔ پرانا انوائس منسوخ ہوتا ہے اور نیا جاری ہوتا ہے، اور قیمت کا فرق خودکار طور پر درج ہوتا ہے، اس لیے حسابات ہمیشہ مطابقت رکھتے ہیں۔", ar: "نعم. تُلغى الفاتورة القديمة وتصدر فاتورة جديدة ويُسجَّل فرق السعر تلقائيًا، فتبقى الدفاتر متطابقة دائمًا." },
      },
      {
        q: { en: "How does stock work between the factory and outlets?", ur: "فیکٹری اور آؤٹ لیٹس کے درمیان اسٹاک کیسے کام کرتا ہے؟", ar: "كيف يعمل المخزون بين المصنع والمنافذ؟" },
        a: { en: "Stock is kept branch by branch. Outlets cannot sell more than they hold, while the factory can sell and dispatch before production is recorded. Stock never goes below zero.", ur: "اسٹاک ہر برانچ کا الگ رکھا جاتا ہے۔ آؤٹ لیٹس اپنے اسٹاک سے زیادہ فروخت نہیں کر سکتے، جبکہ فیکٹری پروڈکشن درج ہونے سے پہلے بھی فروخت اور ڈسپیچ کر سکتی ہے۔ اسٹاک کبھی صفر سے نیچے نہیں جاتا۔", ar: "يُحفظ المخزون لكل فرع على حدة. لا تستطيع المنافذ بيع أكثر مما تملك، بينما يستطيع المصنع البيع والإرسال قبل تسجيل الإنتاج. ولا ينزل المخزون عن الصفر." },
      },
      {
        q: { en: "Is it only for plastic?", ur: "کیا یہ صرف پلاسٹک کے لیے ہے؟", ar: "هل هو للبلاستيك فقط؟" },
        a: { en: "No. It was built for a plastic maker that also sells chemicals by the bag and by the kg, and it suits any manufacturer or trader with stock, credit customers and staff.", ur: "نہیں۔ یہ ایک پلاسٹک ساز کے لیے بنا جو کیمیکل بھی بوری اور کلو کے حساب سے بیچتا ہے، اور ہر اس مینوفیکچرر یا تاجر کے لیے موزوں ہے جس کے پاس اسٹاک، ادھار کے گاہک اور عملہ ہو۔", ar: "لا. بُني لمصنّع بلاستيك يبيع أيضًا الكيماويات بالكيس وبالكيلو، ويناسب أي مصنّع أو تاجر لديه مخزون وعملاء آجلون وموظفون." },
      },
      {
        q: { en: "Who can see what?", ur: "کون کیا دیکھ سکتا ہے؟", ar: "من يستطيع رؤية ماذا؟" },
        a: { en: "Every user gets a role and individual permissions, and can be locked to one branch. Every change is written to an audit trail.", ur: "ہر صارف کو رول اور انفرادی اجازتیں ملتی ہیں، اور اسے ایک برانچ تک محدود کیا جا سکتا ہے۔ ہر تبدیلی آڈٹ ٹریل میں درج ہوتی ہے۔", ar: "يحصل كل مستخدم على دور وصلاحيات فردية ويمكن تقييده بفرع واحد. وتُسجَّل كل تغييرات في سجل التدقيق." },
      },
      {
        q: { en: "Is there a mobile app?", ur: "کیا موبائل ایپ ہے؟", ar: "هل يوجد تطبيق جوال؟" },
        a: { en: "The system runs in any browser. Gate passes can also be checked with an Android QR scanner app.", ur: "نظام کسی بھی براؤزر میں چلتا ہے۔ گیٹ پاس اینڈرائیڈ کیو آر اسکینر ایپ سے بھی چیک کیے جا سکتے ہیں۔", ar: "يعمل النظام في أي متصفح. ويمكن أيضًا فحص تصاريح البوابة بتطبيق ماسح QR على أندرويد." },
      },
    ],
  },
};
