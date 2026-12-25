import type { L, Lang } from "./i18n";
import type { Story } from "./stories";
import { seoBySlug } from "./seo-content";

export const nav: { key: string; path: string; label: L }[] = [
  { key: "solutions", path: "/solutions", label: { en: "Solutions", ur: "حل" } },
  { key: "custom-portal", path: "/custom-portal", label: { en: "Custom Portal", ur: "کسٹم پورٹل" } },
  { key: "business-website", path: "/business-website", label: { en: "Business Website", ur: "بزنس ویب سائٹ" } },
  { key: "about", path: "/about", label: { en: "About", ur: "ہمارے بارے میں" } },
  { key: "contact", path: "/contact", label: { en: "Contact", ur: "رابطہ" } },
];

export const ui = {
  demo: { en: "Request a Demo", ur: "ڈیمو حاصل کریں" },
  seePricing: { en: "See pricing", ur: "قیمتیں دیکھیں" },
  learnMore: { en: "Learn more", ur: "مزید جانیں" },
  language: { en: "اردو", ur: "English" },
  whatsapp: { en: "Chat on WhatsApp", ur: "واٹس ایپ پر بات کریں" },
  callUs: { en: "Call us", ur: "ہمیں کال کریں" },
  newBadge: { en: "New", ur: "نیا" },
  liveBadge: { en: "Live", ur: "دستیاب" },
  perMonth: { en: "/ month", ur: "/ ماہانہ" },
  perYear: { en: "/ year", ur: "/ سالانہ" },
  monthly: { en: "Monthly", ur: "ماہانہ" },
  yearly: { en: "Yearly", ur: "سالانہ" },
  save: { en: "2 months free", ur: "2 ماہ مفت" },
  popular: { en: "Most popular", ur: "سب سے مقبول" },
  getStarted: { en: "Get started", ur: "شروع کریں" },
  contactSales: { en: "Talk to us", ur: "ہم سے بات کریں" },
  explorePortals: { en: "Explore all portals", ur: "تمام پورٹلز دیکھیں" },
  exploreSolutions: { en: "Explore all solutions", ur: "تمام حل دیکھیں" },
  samplePreview: {
    en: "Sample preview. Real answers come from your school's data.",
    ur: "نمونہ پیش نظارہ۔ اصل جوابات آپ کے اسکول کے ڈیٹا سے آتے ہیں۔",
  },
  rights: { en: "All rights reserved.", ur: "جملہ حقوق محفوظ ہیں۔" },
  poweredBy: { en: "Built by", ur: "تیار کردہ" },
  quickLinks: { en: "Explore", ur: "دریافت کریں" },
  contactUs: { en: "Contact", ur: "رابطہ" },
};

export const hero = {
  badge: { en: "AI-powered school management for Pakistan", ur: "پاکستان کے لیے اے آئی سے چلنے والا اسکول مینجمنٹ" },
  titleA: { en: "Run your entire school", ur: "اپنا پورا اسکول" },
  titleB: { en: "from one smart platform", ur: "ایک سمارٹ پلیٹ فارم سے چلائیں" },
  sub: {
    en: "Admissions, attendance, fees, exams, and parent communication, in English and Urdu, with an AI assistant that saves your staff hours every day.",
    ur: "داخلے، حاضری، فیس، امتحانات اور والدین سے رابطہ، اردو اور انگریزی میں، ایک اے آئی اسسٹنٹ کے ساتھ جو آپ کے عملے کے روزانہ کئی گھنٹے بچاتا ہے۔",
  },
  points: [
    { en: "Works on web and Android", ur: "ویب اور اینڈرائیڈ پر کام کرتا ہے" },
    { en: "Urdu and English", ur: "اردو اور انگریزی" },
    { en: "Biometric and SMS ready", ur: "بائیو میٹرک اور ایس ایم ایس تیار" },
  ] as L[],
};

export const stats: { value: string; label: L }[] = [
  { value: "15+", label: { en: "Modules in one system", ur: "ایک سسٹم میں ماڈیولز" } },
  { value: "6", label: { en: "Role-based portals", ur: "کردار پر مبنی پورٹلز" } },
  { value: "5+", label: { en: "Years of experience", ur: "سال کا تجربہ" } },
  { value: "2", label: { en: "Languages, EN & UR", ur: "زبانیں، اردو اور انگریزی" } },
];

export const modules: { icon: string; label: L }[] = [
  { icon: "UserPlus", label: { en: "Admission", ur: "داخلہ" } },
  { icon: "CalendarCheck", label: { en: "Attendance", ur: "حاضری" } },
  { icon: "ClipboardList", label: { en: "Examination", ur: "امتحانات" } },
  { icon: "MonitorPlay", label: { en: "Online LMS", ur: "آن لائن لیکچرز" } },
  { icon: "Wallet", label: { en: "Finance & Fees", ur: "مالیات اور فیس" } },
  { icon: "GraduationCap", label: { en: "Students", ur: "طلبہ" } },
  { icon: "Clock", label: { en: "Timetable", ur: "ٹائم ٹیبل" } },
  { icon: "Building2", label: { en: "Administration", ur: "انتظامیہ" } },
  { icon: "Bus", label: { en: "Transport", ur: "ٹرانسپورٹ" } },
  { icon: "BookOpen", label: { en: "Academics", ur: "تعلیمی امور" } },
  { icon: "Banknote", label: { en: "Payroll", ur: "تنخواہ" } },
  { icon: "Network", label: { en: "Multi-campus", ur: "متعدد کیمپس" } },
  { icon: "Users", label: { en: "HR", ur: "ایچ آر" } },
  { icon: "Award", label: { en: "Certificates", ur: "سرٹیفکیٹ" } },
  { icon: "Library", label: { en: "Library", ur: "لائبریری" } },
];

export type Portal = {
  slug: string;
  icon: string;
  name: L;
  tagline: L;
  features: L[];
};

export const portals: Portal[] = [
  {
    slug: "admin",
    icon: "ShieldCheck",
    name: { en: "Admin Portal", ur: "ایڈمن پورٹل" },
    tagline: { en: "Full control of your school in one dashboard", ur: "ایک ڈیش بورڈ میں پورے اسکول پر مکمل کنٹرول" },
    features: [
      { en: "Student and staff records with digital ID cards", ur: "ڈیجیٹل شناختی کارڈ کے ساتھ طلبہ اور عملے کا ریکارڈ" },
      { en: "Admission forms and enquiry tracking", ur: "داخلہ فارم اور انکوائری ٹریکنگ" },
      { en: "Leaving and birth certificates in one click", ur: "ایک کلک میں لیونگ اور برتھ سرٹیفکیٹ" },
      { en: "Role permissions for every staff member", ur: "ہر عملے کے رکن کے لیے اجازتیں" },
      { en: "Live reports on attendance, fees and results", ur: "حاضری، فیس اور نتائج کی لائیو رپورٹس" },
    ],
  },
  {
    slug: "teacher",
    icon: "PenLine",
    name: { en: "Teacher Portal", ur: "ٹیچر پورٹل" },
    tagline: { en: "Less paperwork, more teaching", ur: "کم کاغذی کام، زیادہ تدریس" },
    features: [
      { en: "Mark attendance in seconds from phone or web", ur: "فون یا ویب سے سیکنڈوں میں حاضری لگائیں" },
      { en: "Enter marks and generate result cards", ur: "نمبر درج کریں اور رزلٹ کارڈ بنائیں" },
      { en: "Share homework, notes and online lectures", ur: "ہوم ورک، نوٹس اور آن لائن لیکچرز شیئر کریں" },
      { en: "AI-drafted report card comments", ur: "اے آئی سے تیار کردہ رپورٹ کارڈ تبصرے" },
      { en: "Personal timetable and class lists", ur: "ذاتی ٹائم ٹیبل اور کلاس فہرستیں" },
    ],
  },
  {
    slug: "parent",
    icon: "Users",
    name: { en: "Parent App", ur: "پیرنٹ ایپ" },
    tagline: { en: "Parents stay informed without calling the school", ur: "والدین اسکول کو فون کیے بغیر باخبر رہتے ہیں" },
    features: [
      { en: "Daily attendance calendar for each child", ur: "ہر بچے کا روزانہ حاضری کیلنڈر" },
      { en: "Result cards and performance graphs", ur: "رزلٹ کارڈ اور کارکردگی کے گراف" },
      { en: "Fee challans, dues and payment history", ur: "فیس چالان، بقایاجات اور ادائیگی کی تاریخ" },
      { en: "Instant notices and homework alerts", ur: "فوری نوٹس اور ہوم ورک الرٹس" },
      { en: "AI assistant that answers in Urdu or English", ur: "اے آئی اسسٹنٹ جو اردو یا انگریزی میں جواب دیتا ہے" },
    ],
  },
  {
    slug: "student",
    icon: "Backpack",
    name: { en: "Student Portal", ur: "اسٹوڈنٹ پورٹل" },
    tagline: { en: "Learning, schedules and results in a student's pocket", ur: "سیکھنا، شیڈول اور نتائج طالب علم کی جیب میں" },
    features: [
      { en: "Online lectures and recorded classes", ur: "آن لائن لیکچرز اور ریکارڈ شدہ کلاسیں" },
      { en: "Assignments with deadlines and submissions", ur: "ڈیڈ لائن اور جمع کرانے کے ساتھ اسائنمنٹس" },
      { en: "Timetable, datesheet and results", ur: "ٹائم ٹیبل، ڈیٹ شیٹ اور نتائج" },
      { en: "Library catalogue and borrowed books", ur: "لائبریری کیٹلاگ اور لی گئی کتابیں" },
      { en: "AI study helper for practice questions", ur: "مشقی سوالات کے لیے اے آئی اسٹڈی ہیلپر" },
    ],
  },
  {
    slug: "accounts",
    icon: "Calculator",
    name: { en: "Accounts & Cashier Portal", ur: "اکاؤنٹس اور کیشیئر پورٹل" },
    tagline: { en: "Fees collected, tracked and reconciled automatically", ur: "فیس خودکار طور پر وصول، ٹریک اور حساب میں شامل" },
    features: [
      { en: "Fee challans in bulk with family discounts", ur: "فیملی رعایت کے ساتھ بلک فیس چالان" },
      { en: "Cashier counter with instant receipts", ur: "فوری رسید کے ساتھ کیشیئر کاؤنٹر" },
      { en: "Expense ledger and weekly expense report", ur: "اخراجات کا کھاتہ اور ہفتہ وار رپورٹ" },
      { en: "Defaulter lists with automatic SMS reminders", ur: "نادہندگان کی فہرست اور خودکار ایس ایم ایس یاددہانی" },
      { en: "Payroll and salary slips", ur: "تنخواہ اور سیلری سلپ" },
    ],
  },
  {
    slug: "campus",
    icon: "Network",
    name: { en: "Multi-Campus HQ", ur: "ملٹی کیمپس ہیڈ آفس" },
    tagline: { en: "Every branch, one super admin view", ur: "ہر برانچ، ایک سپر ایڈمن منظر" },
    features: [
      { en: "Compare attendance, fees and results across branches", ur: "برانچوں میں حاضری، فیس اور نتائج کا موازنہ" },
      { en: "Central policies with branch-level control", ur: "برانچ سطح کے کنٹرول کے ساتھ مرکزی پالیسیاں" },
      { en: "Staff transfers between campuses", ur: "کیمپسوں کے درمیان عملے کا تبادلہ" },
      { en: "Consolidated financial statements", ur: "مجموعی مالیاتی گوشوارے" },
      { en: "Branch performance alerts", ur: "برانچ کی کارکردگی کے الرٹس" },
    ],
  },
];

export type Solution = {
  slug: string;
  icon: string;
  name: L;
  tagline: L;
  description: L;
  features: L[];
  status: "live" | "new";
  url?: string;
  pricingOnSite?: boolean;
  category: "education" | "health" | "business" | "retail";
  accent: string;
  forWho: L[];
  /** Copy for the shared solution page: statement, before/after and FAQs. */
  story?: Story;
  /** Per-language SEO fields edited in the dashboard. */
  seo?: Seo;
  /** Sections switched off in the dashboard (see SECTION_KEYS). */
  hidden?: string[];
  /** Display order (lower first). */
  sort?: number;
  /** Which dashboard picture to show (one of the built-in product slugs). Defaults to the slug. */
  mock?: string;
};

export type SeoFields = { title?: string; description?: string; keywords?: string; schema?: string };
export type Seo = { ogImage?: string; langs?: Partial<Record<Lang, SeoFields>> };

/** Sections of the shared solution page that can be switched on or off. */
export const SECTION_KEYS = ["marquee", "statement", "compare", "action", "whoFor", "steps", "pricing", "faq", "others"] as const;

// Placeholder product line-up. Edit to match the SaaS platforms you actually offer.
const baseSolutions: Solution[] = [
  {
    slug: "schooldesk",
    category: "education",
    icon: "School",
    status: "live",
    url: "https://eportal.pk",
    name: { en: "SchoolDesk", ur: "اسکول ڈیسک" },
    tagline: { en: "Complete school management", ur: "مکمل اسکول مینجمنٹ" },
    description: {
      en: "Our flagship platform for schools and colleges: admissions, attendance, exams, fees, timetable and parent communication in one place.",
      ur: "اسکولوں اور کالجوں کے لیے ہمارا بنیادی پلیٹ فارم: داخلے، حاضری، امتحانات، فیس، ٹائم ٹیبل اور والدین سے رابطہ ایک جگہ۔",
    },
    features: [
      { en: "15+ integrated modules", ur: "15 سے زائد مربوط ماڈیولز" },
      { en: "Web portal plus Android apps", ur: "ویب پورٹل اور اینڈرائیڈ ایپس" },
      { en: "Biometric attendance integration", ur: "بائیو میٹرک حاضری انضمام" },
      { en: "Bulk SMS from your own SIM", ur: "اپنی سم سے بلک ایس ایم ایس" },
    ],
    accent: "from-brand-400 to-brand-700",
    forWho: [
      { en: "Private schools and colleges", ur: "نجی اسکول اور کالجز" },
      { en: "Multi-branch education groups", ur: "متعدد برانچ والے تعلیمی گروپ" },
      { en: "Principals who want fewer registers", ur: "وہ پرنسپل جو رجسٹرز کم کرنا چاہتے ہیں" },
    ],
  },
  {
    slug: "approveflow",
    category: "business",
    icon: "Workflow",
    status: "live",
    url: "https://www.primaportal.co.za/login",
    name: { en: "ApproveFlow", ur: "اپروو فلو" },
    tagline: { en: "Enterprise workflow and management system", ur: "انٹرپرائز ورک فلو اور مینجمنٹ سسٹم" },
    description: {
      en: "One secure place for an organisation's people, documents and approvals. Manage users, store and track documents, automate approval workflows and see live reports.",
      ur: "ادارے کے افراد، دستاویزات اور منظوریوں کے لیے ایک محفوظ جگہ۔ صارفین کا انتظام کریں، دستاویزات محفوظ اور ٹریک کریں، منظوری کے ورک فلو خودکار بنائیں اور لائیو رپورٹس دیکھیں۔",
    },
    features: [
      { en: "User, role and permission management", ur: "صارفین، کردار اور اجازتوں کا انتظام" },
      { en: "Document management in one place", ur: "دستاویزات کا انتظام ایک جگہ" },
      { en: "Automated approval workflows", ur: "خودکار منظوری ورک فلو" },
      { en: "Reports, analytics and real-time notifications", ur: "رپورٹس، تجزیات اور فوری اطلاعات" },
    ],
    accent: "from-sky-400 to-indigo-600",
    forWho: [
      { en: "Organisations with many teams and documents", ur: "بہت سی ٹیموں اور دستاویزات والے ادارے" },
      { en: "HR, legal and operations managers", ur: "ایچ آر، قانونی اور آپریشنز مینیجرز" },
      { en: "Leaders who need one source of truth", ur: "وہ رہنما جنہیں ایک مستند ذریعہ چاہیے" },
    ],
  },
  {
    slug: "lessonbook",
    category: "retail",
    icon: "Car",
    status: "live",
    url: "https://hayroutes.com/",
    name: { en: "LessonBook", ur: "لیسن بک" },
    tagline: { en: "Driving school platform for learners and instructors", ur: "سیکھنے والوں اور انسٹرکٹرز کے لیے ڈرائیونگ اسکول پلیٹ فارم" },
    description: {
      en: "LessonBook connects learners with driving instructors and gives driving schools the tools to run everything: lesson booking, scheduling, progress tracking, fleet and billing.",
      ur: "لیسن بک سیکھنے والوں کو ڈرائیونگ انسٹرکٹرز سے ملاتا ہے اور ڈرائیونگ اسکولوں کو سب کچھ چلانے کے ٹولز دیتا ہے: اسباق کی بکنگ، شیڈولنگ، پیشرفت کی ٹریکنگ، گاڑیاں اور بلنگ۔",
    },
    features: [
      { en: "Learners book lessons and track milestones", ur: "سیکھنے والے اسباق بک کرتے اور سنگ میل ٹریک کرتے ہیں" },
      { en: "Smart instructor scheduling and lesson templates", ur: "انسٹرکٹرز کے لیے سمارٹ شیڈولنگ اور لیسن ٹیمپلیٹس" },
      { en: "Fleet maintenance, licence and insurance tracking", ur: "گاڑیوں کی مینٹیننس، لائسنس اور انشورنس ٹریکنگ" },
      { en: "Admin billing, permissions and reports", ur: "ایڈمن بلنگ، اجازتیں اور رپورٹس" },
    ],
    accent: "from-amber-400 to-orange-600",
    forWho: [
      { en: "Learners preparing for a driving licence", ur: "ڈرائیونگ لائسنس کی تیاری کرنے والے" },
      { en: "Professional driving instructors", ur: "پیشہ ور ڈرائیونگ انسٹرکٹرز" },
      { en: "Driving schools and fleet managers", ur: "ڈرائیونگ اسکول اور فلیٹ مینیجرز" },
    ],
  },
  {
    slug: "leadchat",
    category: "business",
    icon: "Bot",
    status: "live",
    url: "https://axcelworld.com/",
    name: { en: "LeadChat", ur: "لیڈ چیٹ" },
    tagline: { en: "AI sales agent for your website", ur: "آپ کی ویب سائٹ کے لیے لیڈ چیٹ" },
    description: {
      en: "A chatbot agent that talks to your website visitors, captures and scores leads, follows up automatically and shows your sales pipeline in one dashboard.",
      ur: "ایک چیٹ بوٹ ایجنٹ جو آپ کی ویب سائٹ کے وزیٹرز سے بات کرتا ہے، لیڈز حاصل اور اسکور کرتا ہے، خودکار فالو اپ کرتا ہے اور سیلز پائپ لائن ایک ڈیش بورڈ میں دکھاتا ہے۔",
    },
    features: [
      { en: "AI chatbot agent for your website", ur: "آپ کی ویب سائٹ کے لیے اے آئی چیٹ بوٹ ایجنٹ" },
      { en: "Lead capture and AI lead scoring", ur: "لیڈ کیپچر اور اے آئی لیڈ اسکورنگ" },
      { en: "Automated follow-ups", ur: "خودکار فالو اپ" },
      { en: "Sales and pipeline dashboard", ur: "سیلز اور پائپ لائن ڈیش بورڈ" },
    ],
    accent: "from-teal-400 to-emerald-700",
    forWho: [
      { en: "Businesses with website visitors who never get a reply", ur: "وہ کاروبار جن کی ویب سائٹ کے وزیٹرز کو جواب نہیں ملتا" },
      { en: "Sales teams that want better leads", ur: "سیلز ٹیمیں جو بہتر لیڈز چاہتی ہیں" },
      { en: "Online stores and agencies", ur: "آن لائن اسٹورز اور ایجنسیاں" },
    ],
  },
  {
    slug: "saledesk",
    category: "retail",
    icon: "ShoppingCart",
    status: "live",
    url: "https://posale.axcelstudio.com/",
    name: { en: "SaleDesk", ur: "سیل ڈیسک" },
    tagline: { en: "AI-powered point of sale", ur: "اے آئی سے چلنے والا پوائنٹ آف سیل" },
    description: {
      en: "A custom point-of-sale system that streamlines retail operations. Sell faster, manage inventory in real time and see powerful business insights.",
      ur: "ایک حسب ضرورت پوائنٹ آف سیل سسٹم جو ریٹیل آپریشنز کو آسان بناتا ہے۔ تیزی سے فروخت کریں، انوینٹری کو فوری طور پر منظم کریں اور کاروباری رجحانات دیکھیں۔",
    },
    features: [
      { en: "Real-time sales analytics", ur: "فوری سیلز تجزیات" },
      { en: "Real-time inventory management", ur: "فوری انوینٹری مینجمنٹ" },
      { en: "Customer management", ur: "کسٹمر مینجمنٹ" },
      { en: "Sales and order management", ur: "سیلز اور آرڈر مینجمنٹ" },
    ],
    accent: "from-stone-500 to-stone-800",
    forWho: [
      { en: "Retail shops and stores", ur: "ریٹیل دکانیں اور اسٹورز" },
      { en: "Multi-branch retailers", ur: "متعدد برانچ والے ریٹیلرز" },
      { en: "Owners who want live sales insight", ur: "وہ مالکان جنہیں فوری سیلز معلومات چاہیے" },
    ],
  },
  {
    slug: "smartinvoice",
    category: "business",
    icon: "Wallet",
    status: "new",
    url: "https://ledger.axcelworld.com/",
    mock: "smartinvoice",
    name: { en: "Smart Invoice", ur: "سمارٹ انوائس", es: "Smart Invoice", nl: "Smart Invoice", ar: "Smart Invoice" },
    tagline: {
      en: "Professional invoicing made simple",
      ur: "پیشہ ورانہ انوائسنگ، آسان انداز میں",
      es: "Facturación profesional, sin complicaciones",
      nl: "Professioneel factureren, eenvoudig gemaakt",
      ar: "فوترة احترافية بكل بساطة",
    },
    description: {
      en: "An invoice management system for modern businesses. Create numbered invoices, bill clients in the currency they pay in, and follow revenue and pending payments on one dashboard.",
      ur: "جدید کاروبار کے لیے انوائس مینجمنٹ سسٹم۔ نمبر والی انوائس بنائیں، گاہک کی کرنسی میں بل بھیجیں، اور آمدنی اور زیر التوا ادائیگیاں ایک ڈیش بورڈ میں دیکھیں۔",
      es: "Un sistema de gestión de facturas para empresas modernas. Cree facturas numeradas, facture en la moneda de pago de cada cliente y siga ingresos y cobros pendientes en un único panel.",
      nl: "Een factuurbeheersysteem voor moderne bedrijven. Maak genummerde facturen, factureer in de valuta waarin uw klant betaalt en volg omzet en openstaande betalingen in één dashboard.",
      ar: "نظام لإدارة الفواتير للأعمال العصرية. أنشئ فواتير مرقّمة، وحاسب العميل بالعملة التي يدفع بها، وتابع الإيرادات والمدفوعات المعلّقة في لوحة واحدة.",
    },
    features: [
      {
        en: "Invoice numbers that count up on their own (INV-0001, INV-0002)",
        ur: "خود بخود بڑھنے والے انوائس نمبر (INV-0001، INV-0002)",
        es: "Números de factura que avanzan solos (INV-0001, INV-0002)",
        nl: "Factuurnummers die vanzelf oplopen (INV-0001, INV-0002)",
        ar: "أرقام فواتير تزداد تلقائيًا (INV-0001، INV-0002)",
      },
      {
        en: "Billing in PKR, USD, AUD, EUR, GBP, AED, INR and SAR",
        ur: "روپے، ڈالر، آسٹریلین ڈالر، یورو، پاؤنڈ، درہم، بھارتی روپے اور ریال میں بلنگ",
        es: "Facturación en PKR, USD, AUD, EUR, GBP, AED, INR y SAR",
        nl: "Factureren in PKR, USD, AUD, EUR, GBP, AED, INR en SAR",
        ar: "فوترة بعملات PKR وUSD وAUD وEUR وGBP وAED وINR وSAR",
      },
      {
        en: "Dashboard with revenue, pending invoices and client data",
        ur: "آمدنی، زیر التوا انوائس اور کلائنٹ ڈیٹا کا ڈیش بورڈ",
        es: "Panel con ingresos, facturas pendientes y datos de clientes",
        nl: "Dashboard met omzet, openstaande facturen en klantgegevens",
        ar: "لوحة تعرض الإيرادات والفواتير المعلّقة وبيانات العملاء",
      },
      {
        en: "Roles for your team and an activity log",
        ur: "ٹیم کے لیے کردار اور سرگرمی کا لاگ",
        es: "Roles para su equipo y un registro de actividad",
        nl: "Rollen voor uw team en een activiteitenlogboek",
        ar: "أدوار لفريقك وسجل للنشاط",
      },
    ],
    accent: "from-violet-400 to-purple-700",
    forWho: [
      {
        en: "Freelancers and agencies who bill abroad",
        ur: "فری لانسرز اور ایجنسیاں جو بیرون ملک بل بھیجتی ہیں",
        es: "Autónomos y agencias que facturan al extranjero",
        nl: "Freelancers en bureaus die in het buitenland factureren",
        ar: "المستقلون والوكالات الذين يفوترون عملاء في الخارج",
      },
      {
        en: "Small and growing businesses",
        ur: "چھوٹے اور بڑھتے ہوئے کاروبار",
        es: "Pequeñas empresas en crecimiento",
        nl: "Kleine en groeiende bedrijven",
        ar: "الأعمال الصغيرة والنامية",
      },
      {
        en: "Teams that need to see who did what",
        ur: "وہ ٹیمیں جنہیں معلوم ہونا چاہیے کہ کس نے کیا کیا",
        es: "Equipos que necesitan saber quién hizo qué",
        nl: "Teams die willen weten wie wat deed",
        ar: "الفرق التي تحتاج إلى معرفة من فعل ماذا",
      },
    ],
  },
  {
    slug: "shortenurl",
    category: "business",
    icon: "Globe",
    status: "new",
    url: "https://trimu.net/",
    mock: "shortenurl",
    name: { en: "Shorten URL", ur: "شارٹن یو آر ایل", es: "Shorten URL", nl: "Shorten URL", ar: "Shorten URL" },
    tagline: {
      en: "Short links with analytics and QR codes",
      ur: "تجزیات اور کیو آر کوڈ کے ساتھ مختصر لنکس",
      es: "Enlaces cortos con analítica y códigos QR",
      nl: "Korte links met statistieken en QR-codes",
      ar: "روابط قصيرة مع تحليلات ورموز QR",
    },
    description: {
      en: "Turn long links into short, shareable ones and see how people use them: clicks by country, city, device, browser and source, with a QR code for every link.",
      ur: "لمبے لنکس کو مختصر اور شیئر کرنے کے قابل بنائیں اور دیکھیں لوگ انہیں کیسے استعمال کرتے ہیں: ملک، شہر، ڈیوائس، براؤزر اور ذریعے کے حساب سے کلکس، ہر لنک کے لیے کیو آر کوڈ کے ساتھ۔",
      es: "Convierta enlaces largos en enlaces cortos y fáciles de compartir, y vea cómo se usan: clics por país, ciudad, dispositivo, navegador y origen, con un código QR para cada enlace.",
      nl: "Maak van lange links korte links die makkelijk te delen zijn en zie hoe ze worden gebruikt: klikken per land, stad, apparaat, browser en bron, met een QR-code bij elke link.",
      ar: "حوّل الروابط الطويلة إلى روابط قصيرة سهلة المشاركة، وتعرّف على كيفية استخدامها: النقرات حسب الدولة والمدينة والجهاز والمتصفح والمصدر، مع رمز QR لكل رابط.",
    },
    features: [
      {
        en: "Short links with a downloadable QR code",
        ur: "ڈاؤن لوڈ ہونے والے کیو آر کوڈ کے ساتھ مختصر لنکس",
        es: "Enlaces cortos con código QR descargable",
        nl: "Korte links met een downloadbare QR-code",
        ar: "روابط قصيرة مع رمز QR قابل للتنزيل",
      },
      {
        en: "Click analytics by country, city, device, browser and source",
        ur: "ملک، شہر، ڈیوائس، براؤزر اور ذریعے کے مطابق کلک تجزیات",
        es: "Analítica de clics por país, ciudad, dispositivo, navegador y origen",
        nl: "Klikstatistieken per land, stad, apparaat, browser en bron",
        ar: "تحليلات النقرات حسب الدولة والمدينة والجهاز والمتصفح والمصدر",
      },
      {
        en: "Custom domains and link expiry dates",
        ur: "حسب ضرورت ڈومین اور لنک کی میعاد ختم ہونے کی تاریخیں",
        es: "Dominios personalizados y fechas de caducidad de enlaces",
        nl: "Eigen domeinen en vervaldatums voor links",
        ar: "نطاقات مخصصة وتواريخ انتهاء صلاحية للروابط",
      },
      {
        en: "Team workspaces with access controls",
        ur: "رسائی کے کنٹرول کے ساتھ ٹیم ورک اسپیس",
        es: "Espacios de trabajo en equipo con control de acceso",
        nl: "Teamwerkruimtes met toegangsbeheer",
        ar: "مساحات عمل للفريق مع التحكم في الوصول",
      },
    ],
    accent: "from-cyan-400 to-blue-600",
    forWho: [
      {
        en: "Marketers and creators who share links",
        ur: "لنکس شیئر کرنے والے مارکیٹرز اور کری ایٹرز",
        es: "Especialistas en marketing y creadores que comparten enlaces",
        nl: "Marketeers en makers die links delen",
        ar: "المسوّقون وصنّاع المحتوى الذين يشاركون الروابط",
      },
      {
        en: "Businesses and event organisers",
        ur: "کاروبار اور ایونٹ منتظمین",
        es: "Empresas y organizadores de eventos",
        nl: "Bedrijven en evenementenorganisatoren",
        ar: "الشركات ومنظّمو الفعاليات",
      },
      {
        en: "Teams that want branded links on their own domain",
        ur: "وہ ٹیمیں جنہیں اپنے ڈومین پر برانڈڈ لنکس چاہئیں",
        es: "Equipos que quieren enlaces de marca en su propio dominio",
        nl: "Teams die links onder hun eigen merk en domein willen",
        ar: "الفرق التي تريد روابط تحمل علامتها على نطاقها الخاص",
      },
    ],
  },
  {
    slug: "medcodex",
    category: "health",
    icon: "Stethoscope",
    status: "live",
    url: "https://proed-coder-ai-eight.vercel.app/",
    name: { en: "MedCodeX", ur: "میڈ کوڈ ایکس" },
    tagline: { en: "AI-powered medical coding assistant", ur: "اے آئی سے چلنے والا میڈیکل کوڈنگ اسسٹنٹ" },
    description: {
      en: "This AI assistant helps coding and clinical documentation teams with medical coding, policy research and compliant physician query drafting, so the right answer is found in seconds instead of hours.",
      ur: "یہ اے آئی اسسٹنٹ کوڈنگ اور کلینیکل ڈاکومنٹیشن ٹیموں کی میڈیکل کوڈنگ، پالیسی ریسرچ اور مستند فزیشن کوئری ڈرافٹنگ میں مدد کرتا ہے، تاکہ درست جواب گھنٹوں کے بجائے سیکنڈوں میں ملے۔",
    },
    features: [
      { en: "AI-assisted medical coding", ur: "اے آئی کی مدد سے میڈیکل کوڈنگ" },
      { en: "Policy research in plain language", ur: "سادہ زبان میں پالیسی ریسرچ" },
      { en: "Compliant physician query drafting", ur: "مستند فزیشن کوئری ڈرافٹنگ" },
      { en: "Secure sign-in managed by administrators", ur: "ایڈمنسٹریٹرز کے زیر انتظام محفوظ سائن ان" },
    ],
    accent: "from-cyan-400 to-blue-600",
    forWho: [
      { en: "Medical coders and billing teams", ur: "میڈیکل کوڈرز اور بلنگ ٹیمیں" },
      { en: "Clinical documentation improvement (CDI) teams", ur: "کلینیکل ڈاکومنٹیشن امپروومنٹ (سی ڈی آئی) ٹیمیں" },
      { en: "Clinics, hospitals and staffing firms", ur: "کلینکس، اسپتال اور اسٹاف فرمیں" },
    ],
  },
  {
    slug: "factorydesk",
    category: "business",
    icon: "Building2",
    status: "new",
    accent: "from-amber-400 to-orange-600",
    name: { en: "FactoryDesk", ur: "فیکٹری ڈیسک", ar: "فاكتوري ديسك" },
    tagline: {
      en: "Sales, stock, production and payroll in one system",
      ur: "سیلز، اسٹاک، پروڈکشن اور تنخواہ ایک ہی نظام میں",
      ar: "المبيعات والمخزون والإنتاج والرواتب في نظام واحد",
    },
    description: {
      en: "A business management system for manufacturers and their outlets. Invoice cash and credit sales, track branch-wise stock and production batches, keep party ledgers, pay staff and see profit and loss, with English and Urdu screens and a full audit trail.",
      ur: "مینوفیکچررز اور ان کے آؤٹ لیٹس کے لیے بزنس مینجمنٹ سسٹم۔ نقد اور ادھار فروخت کے انوائس بنائیں، برانچ کے مطابق اسٹاک اور پروڈکشن بیچ دیکھیں، پارٹی لیجر رکھیں، عملے کو تنخواہ دیں اور منافع و نقصان دیکھیں۔ اردو اور انگریزی اسکرینیں اور مکمل آڈٹ ٹریل۔",
      ar: "نظام لإدارة الأعمال للمصنّعين ومنافذ بيعهم. أصدر فواتير البيع النقدي والآجل، وتابع المخزون حسب الفرع ودفعات الإنتاج، واحتفظ بدفاتر الأطراف، وادفع رواتب الموظفين، وشاهد الأرباح والخسائر، بشاشات بالإنجليزية والأردية وسجل تدقيق كامل.",
    },
    features: [
      {
        en: "Cash and credit invoices with split cash and bank payments, plus quotations and customer orders",
        ur: "نقد اور ادھار انوائس، نقد اور بینک کی تقسیم شدہ ادائیگی، کوٹیشن اور کسٹمر آرڈرز",
        ar: "فواتير نقدية وآجلة مع تقسيم الدفع بين النقد والبنك، إضافة إلى عروض الأسعار وطلبات العملاء",
      },
      {
        en: "Branch-wise stock, production batches and gate passes with a QR scanner app",
        ur: "برانچ کے مطابق اسٹاک، پروڈکشن بیچ اور کیو آر اسکینر ایپ کے ساتھ گیٹ پاس",
        ar: "مخزون حسب الفرع ودفعات إنتاج وتصاريح بوابة مع تطبيق ماسح QR",
      },
      {
        en: "Chemicals sold by the bag or by the kg, with decimal quantities and their own receivables ledger",
        ur: "کیمیکل بوری یا کلو کے حساب سے فروخت، اعشاری مقدار اور الگ وصولیوں کا لیجر",
        ar: "مواد كيميائية تُباع بالكيس أو بالكيلو بكميات عشرية ودفتر ذمم مدينة خاص بها",
      },
      {
        en: "Receivables, payables, cash and bank accounts, cheques, expenses, purchases and vendors",
        ur: "وصولیاں، ادائیگیاں، نقد اور بینک اکاؤنٹس، چیک، اخراجات، خریداری اور وینڈرز",
        ar: "الذمم المدينة والدائنة وحسابات النقد والبنك والشيكات والمصروفات والمشتريات والموردون",
      },
      {
        en: "Monthly and weekly staff pay with attendance, advances, bonuses and printable salary sheets",
        ur: "ماہانہ اور ہفتہ وار عملے کی تنخواہ، حاضری، ایڈوانس، بونس اور قابل پرنٹ تنخواہ شیٹس",
        ar: "رواتب شهرية وأسبوعية مع الحضور والسلف والمكافآت وكشوف رواتب قابلة للطباعة",
      },
      {
        en: "Party ledger, day book, profit and loss, stock and receivables reports, and an owner dashboard",
        ur: "پارٹی لیجر، روزنامچہ، منافع و نقصان، اسٹاک اور وصولیوں کی رپورٹس اور مالک کا ڈیش بورڈ",
        ar: "دفتر الأطراف ودفتر اليومية والأرباح والخسائر وتقارير المخزون والذمم ولوحة تحكم للمالك",
      },
      {
        en: "Roles and per-user permissions, branch-locked users and an audit trail",
        ur: "رولز اور ہر صارف کی اجازتیں، برانچ تک محدود صارفین اور آڈٹ ٹریل",
        ar: "أدوار وصلاحيات لكل مستخدم ومستخدمون مقيّدون بفرع وسجل تدقيق",
      },
    ],
    forWho: [
      {
        en: "Manufacturers with a factory and one or more outlets",
        ur: "وہ مینوفیکچررز جن کی فیکٹری اور ایک یا زیادہ آؤٹ لیٹس ہیں",
        ar: "المصنّعون الذين لديهم مصنع ومنفذ بيع واحد أو أكثر",
      },
      {
        en: "Plastic, chemical and raw material traders who sell on credit",
        ur: "پلاسٹک، کیمیکل اور خام مال کے تاجر جو ادھار پر فروخت کرتے ہیں",
        ar: "تجّار البلاستيك والكيماويات والمواد الخام الذين يبيعون بالآجل",
      },
      {
        en: "Owners who want daily numbers without chasing registers",
        ur: "وہ مالکان جو رجسٹروں کے پیچھے بھاگے بغیر روزانہ کے اعداد چاہتے ہیں",
        ar: "الملاك الذين يريدون أرقام اليوم دون ملاحقة الدفاتر",
      },
    ],
  },
  {
    slug: "influnexa",
    category: "business",
    icon: "Megaphone",
    status: "new",
    url: "https://influnexa.com/",
    mock: "influnexa",
    accent: "from-fuchsia-500 to-violet-700",
    name: { en: "Influnexa", ur: "انفلونیکسا", ar: "إنفلونيكسا" },
    tagline: {
      en: "Find, shortlist and hire verified creators",
      ur: "تصدیق شدہ کرییٹرز تلاش کریں، شارٹ لسٹ کریں اور ہائر کریں",
      ar: "اعثر على صنّاع محتوى موثّقين واختصرهم ووظّفهم",
    },
    description: {
      en: "A platform to discover journalists, creators, speakers and experts, see their real reach on every platform, then connect or hire. Shortlist and compare people, post campaigns, and sign milestone agreements online.",
      ur: "صحافیوں، کرییٹرز، مقررین اور ماہرین کو تلاش کرنے کا پلیٹ فارم۔ ہر پلیٹ فارم پر ان کی اصل رسائی دیکھیں، پھر رابطہ کریں یا ہائر کریں۔ لوگوں کو شارٹ لسٹ اور موازنہ کریں، مہمات شائع کریں اور آن لائن مائل اسٹون معاہدے پر دستخط کریں۔",
      ar: "منصّة لاكتشاف الصحفيين وصنّاع المحتوى والمتحدثين والخبراء، ومعرفة وصولهم الحقيقي على كل منصّة، ثم التواصل معهم أو توظيفهم. اختصر الأشخاص وقارن بينهم، وانشر الحملات، ووقّع اتفاقيات المراحل إلكترونيًا.",
    },
    features: [
      {
        en: "Search verified creators by industry, country, language and reach",
        ur: "صنعت، ملک، زبان اور رسائی کے مطابق تصدیق شدہ کرییٹرز تلاش کریں",
        ar: "ابحث عن صنّاع محتوى موثّقين حسب المجال والدولة واللغة والوصول",
      },
      {
        en: "Real followers and engagement on every platform, with sources shown",
        ur: "ہر پلیٹ فارم پر اصل فالوورز اور انگیجمنٹ، ذرائع کے ساتھ",
        ar: "متابعون وتفاعل حقيقيّان على كل منصّة مع إظهار المصادر",
      },
      {
        en: "Shortlists, private notes and side by side comparison",
        ur: "شارٹ لسٹس، نجی نوٹس اور ساتھ ساتھ موازنہ",
        ar: "قوائم مختصرة وملاحظات خاصة ومقارنة جنبًا إلى جنب",
      },
      {
        en: "Campaigns, hire requests and signed milestone agreements",
        ur: "مہمات، ہائر درخواستیں اور دستخط شدہ مائل اسٹون معاہدے",
        ar: "حملات وطلبات توظيف واتفاقيات مراحل موقّعة",
      },
    ],
    forWho: [
      {
        en: "Brands and agencies running creator campaigns",
        ur: "برانڈز اور ایجنسیاں جو کرییٹر مہمات چلاتی ہیں",
        ar: "العلامات التجارية والوكالات التي تدير حملات صنّاع المحتوى",
      },
      {
        en: "Creators, journalists, speakers and experts who want to be found",
        ur: "کرییٹرز، صحافی، مقررین اور ماہرین جو نظر آنا چاہتے ہیں",
        ar: "صنّاع المحتوى والصحفيون والمتحدثون والخبراء الراغبون في الظهور",
      },
      {
        en: "Managers and talent agents acting for their clients",
        ur: "مینیجرز اور ٹیلنٹ ایجنٹس جو اپنے کلائنٹس کی نمائندگی کرتے ہیں",
        ar: "المديرون ووكلاء المواهب الذين يمثّلون عملاءهم",
      },
    ],
  },
];

/** The built-in line-up with its search text (see seo-content.ts). */
export const solutions: Solution[] = baseSolutions.map((s) => ({ ...s, seo: s.seo ?? seoBySlug[s.slug] }));

export const aiFeatures: { icon: string; title: L; desc: L }[] = [
  {
    icon: "Bot",
    title: { en: "AI Parent Assistant", ur: "اے آئی پیرنٹ اسسٹنٹ" },
    desc: {
      en: "Parents ask about fees, attendance or results in Urdu or English and get an instant, accurate answer from school data.",
      ur: "والدین فیس، حاضری یا نتائج کے بارے میں اردو یا انگریزی میں پوچھیں اور اسکول کے ڈیٹا سے فوری درست جواب پائیں۔",
    },
  },
  {
    icon: "FileText",
    title: { en: "Report Card Comments", ur: "رپورٹ کارڈ تبصرے" },
    desc: {
      en: "Teachers review AI-drafted, personal comments for every student, based on marks and attendance, then edit and approve.",
      ur: "اساتذہ نمبروں اور حاضری کی بنیاد پر ہر طالب علم کے لیے اے آئی سے تیار ذاتی تبصرے دیکھتے، ترمیم کرتے اور منظور کرتے ہیں۔",
    },
  },
  {
    icon: "BellRing",
    title: { en: "Smart Fee Reminders", ur: "سمارٹ فیس یاددہانی" },
    desc: {
      en: "Polite reminders written for each family's situation and sent by SMS or WhatsApp at the right time.",
      ur: "ہر خاندان کی صورتحال کے مطابق مہذب یاددہانی، مناسب وقت پر ایس ایم ایس یا واٹس ایپ کے ذریعے۔",
    },
  },
  {
    icon: "TrendingDown",
    title: { en: "Early Warning Insights", ur: "قبل از وقت انتباہ" },
    desc: {
      en: "Spot students whose attendance or marks are slipping before it becomes a problem, so teachers can step in early.",
      ur: "حاضری یا نمبروں میں کمی والے طلبہ کو مسئلہ بننے سے پہلے پہچانیں تاکہ اساتذہ جلد مدد کر سکیں۔",
    },
  },
];

export const chatDemo: { q: L; a: L }[] = [
  {
    q: { en: "How much fee is due for Ayesha?", ur: "عائشہ کی کتنی فیس باقی ہے؟" },
    a: {
      en: "Ayesha (Class 6-B) has Rs 8,500 due for October. The last date is 10 November. You can pay at the school counter or through your bank app using challan reference 6B-0142.",
      ur: "عائشہ (جماعت 6-بی) کی اکتوبر کی 8,500 روپے فیس باقی ہے۔ آخری تاریخ 10 نومبر ہے۔ آپ اسکول کاؤنٹر پر یا بینک ایپ میں چالان نمبر 6B-0142 سے ادائیگی کر سکتے ہیں۔",
    },
  },
  {
    q: { en: "Was she present this week?", ur: "کیا وہ اس ہفتے حاضر تھی؟" },
    a: {
      en: "Ayesha was present 4 out of 5 days this week. She was absent on Wednesday, and a leave application has not been submitted.",
      ur: "عائشہ اس ہفتے 5 میں سے 4 دن حاضر تھی۔ بدھ کو غیر حاضر تھی اور چھٹی کی درخواست جمع نہیں ہوئی۔",
    },
  },
  {
    q: { en: "How did she do in the monthly test?", ur: "ماہانہ ٹیسٹ میں اس کی کارکردگی کیسی رہی؟" },
    a: {
      en: "She scored 82% overall: Maths 90%, Science 85%, English 78%, Urdu 75%. Her Maths result is her best this term. Extra reading practice may help in Urdu.",
      ur: "اس نے مجموعی طور پر 82% نمبر لیے: ریاضی 90%، سائنس 85%، انگریزی 78%، اردو 75%۔ ریاضی اس ٹرم کا بہترین نتیجہ ہے۔ اردو میں اضافی مطالعہ مفید ہو سکتا ہے۔",
    },
  },
];

export type Plan = {
  key: string;
  name: L;
  monthly: number | null;
  students: L;
  features: L[];
  popular?: boolean;
};

// Placeholder pricing in PKR. Replace with real prices.
export const plans: Plan[] = [
  {
    key: "starter",
    name: { en: "Starter", ur: "اسٹارٹر" },
    monthly: 5000,
    students: { en: "Up to 200 students", ur: "200 طلبہ تک" },
    features: [
      { en: "Admission, attendance, fees, results", ur: "داخلہ، حاضری، فیس، نتائج" },
      { en: "Admin and teacher portals", ur: "ایڈمن اور ٹیچر پورٹلز" },
      { en: "Parent app", ur: "پیرنٹ ایپ" },
      { en: "500 SMS credits per month", ur: "ماہانہ 500 ایس ایم ایس" },
      { en: "Email and phone support", ur: "ای میل اور فون سپورٹ" },
    ],
  },
  {
    key: "growth",
    name: { en: "Growth", ur: "گروتھ" },
    monthly: 12000,
    students: { en: "Up to 600 students", ur: "600 طلبہ تک" },
    popular: true,
    features: [
      { en: "Everything in Starter", ur: "اسٹارٹر کی تمام خصوصیات" },
      { en: "Biometric attendance integration", ur: "بائیو میٹرک حاضری انضمام" },
      { en: "Online lectures and assignments", ur: "آن لائن لیکچرز اور اسائنمنٹس" },
      { en: "AI parent assistant", ur: "اے آئی پیرنٹ اسسٹنٹ" },
      { en: "Transport and library modules", ur: "ٹرانسپورٹ اور لائبریری ماڈیولز" },
    ],
  },
  {
    key: "campus",
    name: { en: "Campus", ur: "کیمپس" },
    monthly: 25000,
    students: { en: "Up to 1,500 students", ur: "1,500 طلبہ تک" },
    features: [
      { en: "Everything in Growth", ur: "گروتھ کی تمام خصوصیات" },
      { en: "Payroll and HR", ur: "پے رول اور ایچ آر" },
      { en: "Report card AI comments", ur: "رپورٹ کارڈ اے آئی تبصرے" },
      { en: "Early warning insights", ur: "قبل از وقت انتباہ" },
      { en: "Priority phone support", ur: "ترجیحی فون سپورٹ" },
    ],
  },
  {
    key: "enterprise",
    name: { en: "Enterprise", ur: "انٹرپرائز" },
    monthly: null,
    students: { en: "Multiple campuses", ur: "متعدد کیمپس" },
    features: [
      { en: "Multi-campus HQ portal", ur: "ملٹی کیمپس ہیڈ آفس پورٹل" },
      { en: "Custom integrations", ur: "حسب ضرورت انضمام" },
      { en: "Staff training on site", ur: "عملے کی آن سائٹ تربیت" },
      { en: "Dedicated account manager", ur: "مخصوص اکاؤنٹ منیجر" },
      { en: "Custom pricing", ur: "حسب ضرورت قیمت" },
    ],
  },
];

export const faqs: { q: L; a: L }[] = [
  {
    q: { en: "Does ePortal work in Urdu?", ur: "کیا ای پورٹل اردو میں کام کرتا ہے؟" },
    a: {
      en: "Yes. Portals, parent app, notices and result cards can be used in Urdu or English, and the AI assistant answers in the language the parent writes in.",
      ur: "جی ہاں۔ پورٹلز، پیرنٹ ایپ، نوٹس اور رزلٹ کارڈ اردو یا انگریزی میں استعمال ہو سکتے ہیں، اور اے آئی اسسٹنٹ اسی زبان میں جواب دیتا ہے جس میں والدین لکھیں۔",
    },
  },
  {
    q: { en: "Can we move our existing student data?", ur: "کیا ہم موجودہ طلبہ کا ڈیٹا منتقل کر سکتے ہیں؟" },
    a: {
      en: "Yes. Send us your Excel sheets and our team imports students, staff and fee records for you during onboarding.",
      ur: "جی ہاں۔ اپنی ایکسل شیٹس بھیجیں اور ہماری ٹیم آن بورڈنگ کے دوران طلبہ، عملے اور فیس کا ریکارڈ آپ کے لیے امپورٹ کر دے گی۔",
    },
  },
  {
    q: { en: "Is our data safe?", ur: "کیا ہمارا ڈیٹا محفوظ ہے؟" },
    a: {
      en: "Data is stored on secured servers with role-based access and regular backups. AI answers only use the school's own records, scoped to the parent or student asking.",
      ur: "ڈیٹا محفوظ سرورز پر کردار پر مبنی رسائی اور باقاعدہ بیک اپ کے ساتھ رکھا جاتا ہے۔ اے آئی جوابات صرف اسکول کے اپنے ریکارڈ سے آتے ہیں اور پوچھنے والے والدین یا طالب علم تک محدود رہتے ہیں۔",
    },
  },
  {
    q: { en: "How long does setup take?", ur: "سیٹ اپ میں کتنا وقت لگتا ہے؟" },
    a: {
      en: "Most schools go live within one to two weeks, including data import and staff training.",
      ur: "زیادہ تر اسکول ڈیٹا امپورٹ اور عملے کی تربیت سمیت ایک سے دو ہفتوں میں چل پڑتے ہیں۔",
    },
  },
  {
    q: { en: "Can we try before we buy?", ur: "کیا خریدنے سے پہلے آزما سکتے ہیں؟" },
    a: {
      en: "Yes. Request a demo and we will walk you through the system with your own school's scenario.",
      ur: "جی ہاں۔ ڈیمو کی درخواست کریں اور ہم آپ کے اپنے اسکول کی مثال کے ساتھ سسٹم دکھائیں گے۔",
    },
  },
];

export const steps: { title: L; desc: L }[] = [
  {
    title: { en: "Book a demo", ur: "ڈیمو بک کریں" },
    desc: { en: "We show the system using your school's real workflow.", ur: "ہم آپ کے اسکول کے اصل طریقہ کار کے ساتھ سسٹم دکھاتے ہیں۔" },
  },
  {
    title: { en: "We import your data", ur: "ہم آپ کا ڈیٹا منتقل کرتے ہیں" },
    desc: { en: "Students, staff and fees move over from your Excel sheets.", ur: "طلبہ، عملہ اور فیس آپ کی ایکسل شیٹس سے منتقل ہوتی ہے۔" },
  },
  {
    title: { en: "Train your team", ur: "اپنی ٹیم کی تربیت" },
    desc: { en: "Short sessions for admins, teachers and cashiers.", ur: "ایڈمن، اساتذہ اور کیشیئرز کے لیے مختصر سیشنز۔" },
  },
  {
    title: { en: "Go live", ur: "لائیو ہو جائیں" },
    desc: { en: "Parents get the app and you get your time back.", ur: "والدین کو ایپ ملتی ہے اور آپ کو آپ کا وقت واپس۔" },
  },
];

export const hubFaqs: { q: L; a: L }[] = [
  {
    q: { en: "What does ePortal offer?", ur: "ای پورٹل کیا پیش کرتا ہے؟" },
    a: {
      en: "ePortal is a family of platforms built by AXCEL in Lahore: SchoolDesk for schools and colleges, ApproveFlow for enterprise workflows and documents, MedCodeX for faster medical coding, LessonBook for driving schools, LeadChat for website sales chat, SaleDesk for retail point of sale, FactoryDesk for manufacturers, SmartInvoice for invoicing, Shorten URL for links and QR codes, and Influnexa for finding and hiring creators. We also build custom portals and business websites.",
      ur: "ای پورٹل لاہور میں ایکسل کے بنائے ہوئے پلیٹ فارمز کا خاندان ہے: اسکولوں اور کالجوں کے لیے اسکول ڈیسک، ورک فلو اور دستاویزات کے لیے اپروو فلو، تیز میڈیکل کوڈنگ کے لیے میڈ کوڈ ایکس، ڈرائیونگ اسکولوں کے لیے لیسن بک، ویب سائٹ سیلز چیٹ کے لیے لیڈ چیٹ، ریٹیل کے لیے سیل ڈیسک، مینوفیکچررز کے لیے فیکٹری ڈیسک، انوائسنگ کے لیے SmartInvoice، لنکس اور کیو آر کوڈز کے لیے Shorten URL، اور کرییٹرز تلاش اور ہائر کرنے کے لیے انفلونیکسا۔ ہم کسٹم پورٹلز اور کاروباری ویب سائٹس بھی بناتے ہیں۔",
    },
  },
  {
    q: { en: "Do I need to use more than one platform?", ur: "کیا ایک سے زیادہ پلیٹ فارم استعمال کرنا ضروری ہے؟" },
    a: {
      en: "No. Every platform works on its own. Choose the one that fits your need and add others later if you want.",
      ur: "نہیں۔ ہر پلیٹ فارم الگ سے کام کرتا ہے۔ اپنی ضرورت کے مطابق ایک چنیں اور چاہیں تو بعد میں دوسرے شامل کریں۔",
    },
  },
  {
    q: { en: "Can we see it before we commit?", ur: "کیا ہم پہلے دیکھ سکتے ہیں؟" },
    a: {
      en: "Yes. Request a demo, tell us which solution you are interested in, and we will walk you through it.",
      ur: "جی ہاں۔ ڈیمو کی درخواست کریں، بتائیں کون سا حل چاہیے، اور ہم آپ کو دکھائیں گے۔",
    },
  },
  {
    q: { en: "Which languages are supported?", ur: "کون سی زبانیں دستیاب ہیں؟" },
    a: {
      en: "This website works in English, Urdu, Spanish, Dutch and Arabic. SchoolDesk works in English and Urdu. Ask us about language support for the other platforms.",
      ur: "یہ ویب سائٹ انگریزی، اردو، ہسپانوی، ڈچ اور عربی میں کام کرتی ہے۔ اسکول ڈیسک اردو اور انگریزی میں کام کرتا ہے۔ دوسرے پلیٹ فارمز کی زبانوں کے بارے میں ہم سے پوچھیں۔",
    },
  },
  {
    q: { en: "How is pricing decided?", ur: "قیمت کیسے طے ہوتی ہے؟" },
    a: {
      en: "We quote based on your needs. Request a demo and we will share a clear price.",
      ur: "ہم آپ کی ضرورت کے مطابق قیمت بتاتے ہیں۔ ڈیمو کی درخواست کریں، ہم واضح قیمت بتائیں گے۔",
    },
  },
];

export const categories: { key: Solution["category"]; title: L; caption: L }[] = [
  { key: "education", title: { en: "Education", ur: "تعلیم" }, caption: { en: "Run a school or college from one place.", ur: "اسکول یا کالج ایک ہی جگہ سے چلائیں۔" } },
  { key: "health", title: { en: "Health and fitness", ur: "صحت اور فٹنس" }, caption: { en: "Train smarter and code medical records faster.", ur: "بہتر ٹریننگ اور تیز میڈیکل کوڈنگ۔" } },
  { key: "business", title: { en: "Business tools", ur: "کاروباری ٹولز" }, caption: { en: "Workflows, reports and sales that run themselves.", ur: "ورک فلو، رپورٹس اور سیلز جو خود چلیں۔" } },
  { key: "retail", title: { en: "Retail and mobility", ur: "ریٹیل اور موبیلٹی" }, caption: { en: "Sell in store and run a driving school.", ur: "دکان پر فروخت کریں اور ڈرائیونگ اسکول چلائیں۔" } },
];
