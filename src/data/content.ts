import { SITE } from "@/app/site";

export const PHONE = SITE.phone;
export const WHATSAPP_URL = SITE.whatsapp;

export const NAV_LINKS: { id: string; ar: string; en: string }[] = [
  { id: "home", ar: "الرئيسية", en: "Home" },
  { id: "services", ar: "خدماتنا", en: "Services" },
  { id: "industries", ar: "حلولنا", en: "Solutions" },
  { id: "audience", ar: "لمن؟", en: "Who it's for" },
  { id: "why", ar: "ليه نظامك؟", en: "Why NIZAMAK" },
  { id: "about", ar: "عن نظامك", en: "About" },
  { id: "contact", ar: "تواصل معنا", en: "Contact" },
];

export const TRUST_ITEMS: {
  arTitle: string;
  enTitle: string;
  arDesc: string;
  enDesc: string;
}[] = [
  {
    arTitle: "100% مخصص",
    enTitle: "100% Custom",
    arDesc: "مصمم على حسب شغلك",
    enDesc: "Built around your workflow",
  },
  {
    arTitle: "بدون اشتراك شهري إجباري",
    enTitle: "No forced monthly plan",
    arDesc: "امتلك نظامك بدون التزام شهري",
    enDesc: "Own your system, no lock-in",
  },
  {
    arTitle: "دعم فني",
    enTitle: "Tech support",
    arDesc: "مساعدة ومتابعة بعد التشغيل",
    enDesc: "Support after launch",
  },
  {
    arTitle: "قابل للتطوير",
    enTitle: "Scalable",
    arDesc: "نظامك يكبر مع نمو شغلك",
    enDesc: "Your system grows with you",
  },
];

export const IDEA_BEFORE: { ar: string; en: string }[] = [
  { ar: "ورق", en: "Paper" },
  { ar: "Excel", en: "Excel" },
  { ar: "رسائل واتساب", en: "WhatsApp messages" },
  { ar: "حسابات منفصلة", en: "Separate accounts" },
  { ar: "بيانات ضايعة", en: "Lost data" },
  { ar: "متابعة يدوية", en: "Manual tracking" },
];

export const IDEA_AFTER: { ar: string; en: string }[] = [
  { ar: "نظام واحد", en: "One system" },
  { ar: "بيانات مركزية", en: "Centralized data" },
  { ar: "تقارير لحظية", en: "Real-time reports" },
  { ar: "صلاحيات مستخدمين", en: "User permissions" },
  { ar: "Automation", en: "Automation" },
  { ar: "Dashboard", en: "Dashboard" },
];

export const SERVICES: {
  icon:
    | "erp"
    | "pos"
    | "inventory"
    | "accounting"
    | "hr"
    | "crm"
    | "automation"
    | "web"
    | "custom";
  arTitle: string;
  enTitle: string;
  arDesc: string;
  enDesc: string;
}[] = [
  {
    icon: "erp",
    arTitle: "ERP",
    enTitle: "ERP",
    arDesc: "إدارة متكاملة لكل عمليات شركتك.",
    enDesc: "Complete management of all your operations.",
  },
  {
    icon: "pos",
    arTitle: "POS",
    enTitle: "POS",
    arDesc: "نقطة بيع سريعة وسهلة ومتكاملة.",
    enDesc: "Fast, easy and integrated point of sale.",
  },
  {
    icon: "inventory",
    arTitle: "Inventory",
    enTitle: "Inventory",
    arDesc: "تحكم كامل في المخزون والحركة والأصناف.",
    enDesc: "Full control over stock, movement and items.",
  },
  {
    icon: "accounting",
    arTitle: "Accounting",
    enTitle: "Accounting",
    arDesc: "تابع الإيرادات والمصروفات والحسابات.",
    enDesc: "Track revenue, expenses and accounts.",
  },
  {
    icon: "hr",
    arTitle: "HR",
    enTitle: "HR",
    arDesc: "إدارة الموظفين والحضور والمرتبات.",
    enDesc: "Manage staff, attendance and payroll.",
  },
  {
    icon: "crm",
    arTitle: "CRM",
    enTitle: "CRM",
    arDesc: "إدارة العملاء والمبيعات والمتابعة.",
    enDesc: "Manage customers, sales and follow-ups.",
  },
  {
    icon: "automation",
    arTitle: "Business Automation",
    enTitle: "Business Automation",
    arDesc: "حوّل العمليات اليدوية إلى عمليات ذكية.",
    enDesc: "Turn manual work into smart operations.",
  },
  {
    icon: "web",
    arTitle: "Web & Mobile Apps",
    enTitle: "Web & Mobile Apps",
    arDesc: "مواقع وتطبيقات مصممة خصيصًا لفكرتك.",
    enDesc: "Websites and apps built for your idea.",
  },
  {
    icon: "custom",
    arTitle: "Custom Software",
    enTitle: "Custom Software",
    arDesc: "لو احتياجك مش موجود... نبنيه من الصفر.",
    enDesc: "If your need doesn't exist, we build it.",
  },
];

export const INDUSTRIES: {
  id: string;
  emoji: string;
  ar: string;
  en: string;
  modules: { ar: string; en: string }[];
}[] = [
  {
    id: "shops",
    emoji: "🏪",
    ar: "المحلات",
    en: "Shops",
    modules: [
      { ar: "POS", en: "POS" },
      { ar: "الأصناف والمنتجات", en: "Products & items" },
      { ar: "المخزون", en: "Inventory" },
      { ar: "العملاء", en: "Customers" },
      { ar: "المبيعات", en: "Sales" },
      { ar: "التقارير", en: "Reports" },
    ],
  },
  {
    id: "factories",
    emoji: "🏭",
    ar: "المصانع",
    en: "Factories",
    modules: [
      { ar: "الإنتاج", en: "Production" },
      { ar: "المواد الخام", en: "Raw materials" },
      { ar: "المخزون", en: "Inventory" },
      { ar: "المشتريات", en: "Purchasing" },
      { ar: "المبيعات", en: "Sales" },
      { ar: "الحسابات", en: "Accounting" },
    ],
  },
  {
    id: "restaurants",
    emoji: "🍽️",
    ar: "المطاعم",
    en: "Restaurants",
    modules: [
      { ar: "POS", en: "POS" },
      { ar: "الأوردرات", en: "Orders" },
      { ar: "المطبخ", en: "Kitchen" },
      { ar: "المخزون", en: "Inventory" },
      { ar: "التقارير", en: "Reports" },
    ],
  },
  {
    id: "companies",
    emoji: "🏢",
    ar: "الشركات",
    en: "Companies",
    modules: [
      { ar: "ERP", en: "ERP" },
      { ar: "HR", en: "HR" },
      { ar: "الحسابات", en: "Accounting" },
      { ar: "CRM", en: "CRM" },
      { ar: "العمليات", en: "Operations" },
      { ar: "التقارير", en: "Reports" },
    ],
  },
  {
    id: "clinics",
    emoji: "🏥",
    ar: "العيادات",
    en: "Clinics",
    modules: [
      { ar: "المواعيد", en: "Appointments" },
      { ar: "ملفات المرضى", en: "Patient records" },
      { ar: "الكشوفات", en: "Visits" },
      { ar: "الفواتير", en: "Invoices" },
      { ar: "التقارير", en: "Reports" },
    ],
  },
  {
    id: "warehouses",
    emoji: "📦",
    ar: "المخازن والتوزيع",
    en: "Warehouses & distribution",
    modules: [
      { ar: "المخزون", en: "Inventory" },
      { ar: "الحركة", en: "Stock movement" },
      { ar: "الشحن والتوزيع", en: "Shipping & delivery" },
      { ar: "المشتريات", en: "Purchasing" },
      { ar: "التقارير", en: "Reports" },
    ],
  },
  {
    id: "services",
    emoji: "🚚",
    ar: "النقل والخدمات",
    en: "Transport & services",
    modules: [
      { ar: "الطلبات", en: "Orders" },
      { ar: "الأسطول", en: "Fleet" },
      { ar: "الجداول", en: "Schedules" },
      { ar: "الفواتير", en: "Invoices" },
      { ar: "التقارير", en: "Reports" },
    ],
  },
  {
    id: "trade",
    emoji: "🛒",
    ar: "التجارة",
    en: "eCommerce / trade",
    modules: [
      { ar: "المنتجات", en: "Products" },
      { ar: "الطلبات", en: "Orders" },
      { ar: "المخزون", en: "Inventory" },
      { ar: "العملاء", en: "Customers" },
      { ar: "التقارير", en: "Reports" },
    ],
  },
  {
    id: "other",
    emoji: "⚙️",
    ar: "أي نشاط آخر",
    en: "Any other activity",
    modules: [
      { ar: "فهم شغلك", en: "Understand your work" },
      { ar: "تحديد الاحتياج", en: "Define the need" },
      { ar: "تصميم مخصوص", en: "Custom design" },
      { ar: "تطوير", en: "Development" },
      { ar: "تشغيل ودعم", en: "Launch & support" },
    ],
  },
];

export const CUSTOM_ITEMS = {
  against: {
    ar: [
      "خصائص مش محتاجها",
      "قوالب محدودة على شغلك",
      "تعقيد زيادة عن اللزوم",
      "عمليات مفروضة عليك",
    ],
    en: [
      "Features you don't need",
      "Workflow limitations",
      "Unnecessary complexity",
      "Forced processes",
    ],
  },
  for: {
    ar: [
      "شغلك إنت",
      "شاشاتك إنت",
      "صلاحياتك إنت",
      "تقاريرك إنت",
      "قواعد بيزنسك",
      "ربطك وتكاملاتك",
    ],
    en: [
      "Your workflow",
      "Your screens",
      "Your permissions",
      "Your reports",
      "Your business rules",
      "Your integrations",
    ],
  },
};

export const ERP_MODULES: { ar: string; en: string }[] = [
  { ar: "Sales", en: "Sales" },
  { ar: "Purchasing", en: "Purchasing" },
  { ar: "Inventory", en: "Inventory" },
  { ar: "Accounting", en: "Accounting" },
  { ar: "HR", en: "HR" },
  { ar: "CRM", en: "CRM" },
  { ar: "Production", en: "Production" },
  { ar: "Reports", en: "Reports" },
  { ar: "Users & Permissions", en: "Users & Permissions" },
];

export const PROCESS_STEPS: { ar: string; en: string; arDesc: string; enDesc: string }[] = [
  {
    ar: "نفهم شغلك",
    en: "We understand your work",
    arDesc: "نجلس معاك ونفهم طبيعة نشاطك وشغلك اليومي.",
    enDesc: "We sit with you and understand your daily work.",
  },
  {
    ar: "نحدد احتياجاتك",
    en: "We define your needs",
    arDesc: "نحدد بالظبط محتاج إيه النظام ينجز.",
    enDesc: "We pin down exactly what the system must do.",
  },
  {
    ar: "نصمم النظام",
    en: "We design the system",
    arDesc: "نصمم الشكل والواجهات على مقاس شغلك.",
    enDesc: "We design the screens to fit your workflow.",
  },
  {
    ar: "نطور ونختبر",
    en: "We build & test",
    arDesc: "نبني النظام ونجربه عشان يشتغل صح.",
    enDesc: "We build it and test it so it works right.",
  },
  {
    ar: "نسلمك وندعمك",
    en: "We deliver & support",
    arDesc: "نسلمك نظامك ونفضل معاك بعد التشغيل.",
    enDesc: "We deliver your system and stay with you.",
  },
];

export const WHY_ITEMS: {
  icon: "custom" | "scratch" | "scalable" | "easy" | "support" | "focused";
  arTitle: string;
  enTitle: string;
  arDesc: string;
  enDesc: string;
}[] = [
  {
    icon: "custom",
    arTitle: "100% Custom",
    enTitle: "100% Custom",
    arDesc: "كل تفصيلة معمولة على حسب احتياجك.",
    enDesc: "Every detail is made for your needs.",
  },
  {
    icon: "scratch",
    arTitle: "Built From Scratch",
    enTitle: "Built From Scratch",
    arDesc: "مش قالب جاهز متغير الألوان.",
    enDesc: "Not a ready template with new colors.",
  },
  {
    icon: "scalable",
    arTitle: "Scalable",
    enTitle: "Scalable",
    arDesc: "ابدأ صغير وكبر النظام معاك.",
    enDesc: "Start small and grow the system with you.",
  },
  {
    icon: "easy",
    arTitle: "Easy To Use",
    enTitle: "Easy To Use",
    arDesc: "واجهة بسيطة للموظف وصاحب البيزنس.",
    enDesc: "Simple UI for staff and the business owner.",
  },
  {
    icon: "support",
    arTitle: "Technical Support",
    enTitle: "Technical Support",
    arDesc: "إحنا معاك بعد التسليم.",
    enDesc: "We're with you after delivery.",
  },
  {
    icon: "focused",
    arTitle: "Business Focused",
    enTitle: "Business Focused",
    arDesc: "بنبدأ من مشكلة شغلك قبل ما نبدأ الكود.",
    enDesc: "We start from your business problem first.",
  },
];

export const DEMO_TABS: {
  id: string;
  ar: string;
  en: string;
  metric: string;
  metricLabelAr: string;
  metricLabelEn: string;
}[] = [
  {
    id: "dashboard",
    ar: "Dashboard",
    en: "Dashboard",
    metric: "12,480",
    metricLabelAr: "مبيعات اليوم",
    metricLabelEn: "Today's sales",
  },
  {
    id: "sales",
    ar: "Sales",
    en: "Sales",
    metric: "386",
    metricLabelAr: "فاتورة اليوم",
    metricLabelEn: "Invoices today",
  },
  {
    id: "inventory",
    ar: "Inventory",
    en: "Inventory",
    metric: "1,240",
    metricLabelAr: "صنف متاح",
    metricLabelEn: "Items in stock",
  },
  {
    id: "accounting",
    ar: "Accounting",
    en: "Accounting",
    metric: "98,500",
    metricLabelAr: "إيراد الشهر",
    metricLabelEn: "Monthly revenue",
  },
  {
    id: "hr",
    ar: "HR",
    en: "HR",
    metric: "42",
    metricLabelAr: "موظف",
    metricLabelEn: "Employees",
  },
  {
    id: "reports",
    ar: "Reports",
    en: "Reports",
    metric: "18",
    metricLabelAr: "تقرير جاهز",
    metricLabelEn: "Ready reports",
  },
  {
    id: "pos",
    ar: "POS",
    en: "POS",
    metric: "58",
    metricLabelAr: "بيع في الساعة",
    metricLabelEn: "Sales this hour",
  },
];

export const IDEAS: { ar: string; en: string; descAr: string; descEn: string }[] = [
  {
    ar: "نظام إدارة مصنع",
    en: "Factory management system",
    descAr: "إنتاج، مواد خام، مخزون ومحاسبة في نظام واحد.",
    descEn: "Production, raw materials, inventory and accounting in one system.",
  },
  {
    ar: "نظام إدارة مطعم",
    en: "Restaurant management system",
    descAr: "من الـ POS لحد المطبخ والمخزون والتقارير.",
    descEn: "From POS to kitchen, inventory and reports.",
  },
  {
    ar: "نظام POS ومخازن",
    en: "POS & warehouses system",
    descAr: "بيع سريع مع متابعة كاملة لحد المخزون.",
    descEn: "Fast sales with full stock tracking.",
  },
  {
    ar: "نظام ERP لشركة",
    en: "ERP for a company",
    descAr: "كل أقسام الشركة على منصة إدارة واحدة.",
    descEn: "All departments on one management platform.",
  },
  {
    ar: "نظام إدارة عيادة",
    en: "Clinic management system",
    descAr: "مواعيد، ملفات مرضى، كشوفات وفواتير.",
    descEn: "Appointments, patient records, visits and invoices.",
  },
  {
    ar: "نظام CRM",
    en: "CRM system",
    descAr: "إدارة عملاءك ومتابعة المبيعات بدقة.",
    descEn: "Manage your customers and track sales precisely.",
  },
];

export const FAQS: { ar: string; en: string; arA: string; enA: string }[] = [
  {
    ar: "هل البرنامج بيتعمل مخصوص لنشاطي؟",
    en: "Is the software built specifically for my business?",
    arA: "أكيد. ده أساس شغلنا — بنصمم ونطور البرنامج كله على حسب طبيعة نشاطك وشغلك.",
    enA: "Absolutely. That's the core of what we do — the software is designed entirely around your business.",
  },
  {
    ar: "هل ممكن أبدأ ببرنامج صغير وأطوره بعدين؟",
    en: "Can I start small and expand later?",
    arA: "نعم، بنصمم النظام من البداية قابل للتطوير، تقدر تبدأ بالإحتياج الأساسي وتضيف لاحقًا.",
    enA: "Yes. We design systems to be scalable from the start — start with the essentials and expand later.",
  },
  {
    ar: "هل لازم أدفع اشتراك شهري؟",
    en: "Do I have to pay a monthly subscription?",
    arA: "لا، مفيش اشتراك شهري إجباري. بتشتري نظامك وتكون مالك له.",
    enA: "No. There's no forced monthly subscription. You own your system.",
  },
  {
    ar: "هل بتعملوا ERP كامل؟",
    en: "Do you build full ERPs?",
    arA: "نعم، بنبني ERP متكامل يشمل المبيعات والمشتريات والمخزون والحسابات والموارد البشرية وغيرها.",
    enA: "Yes, we build full ERPs covering sales, purchasing, inventory, accounting, HR and more.",
  },
  {
    ar: "هل البرنامج يشتغل Offline؟",
    en: "Does the software work offline?",
    arA: "حسب طبيعة المشروع، يمكن تنفيذ أنظمة تعمل محليًا أو عبر الإنترنت.",
    enA: "Depending on the project, we can build systems that run locally or online.",
  },
  {
    ar: "هل ممكن أربط النظام بأجهزة أو خدمات أخرى؟",
    en: "Can I connect the system to other devices or services?",
    arA: "نعم، بننفذ تكاملات مع أجهزة البيع والطابعات والحسابات والخدمات الخارجية حسب احتياجك.",
    enA: "Yes. We build integrations with devices, printers, accounts and external services as needed.",
  },
  {
    ar: "هل توفرون دعم فني؟",
    en: "Do you provide technical support?",
    arA: "نعم، بنوفر دعم فني ومتابعة بعد تسليم النظام.",
    enA: "Yes, we provide technical support after delivery.",
  },
  {
    ar: "هل يمكن إضافة خصائص جديدة مستقبلًا؟",
    en: "Can new features be added later?",
    arA: "بالطبع، النظام قابل للتوسعة وإضافة ميزات جديدة وقت ما تحتاج.",
    enA: "Of course. The system is extensible and new features can be added whenever you need.",
  },
  {
    ar: "هل بتعملوا تطبيق موبايل وموقع مع النظام؟",
    en: "Do you build mobile apps and websites with the system?",
    arA: "نعم، بنعمل مواقع وتطبيقات موبايل مكملة للنظام على حسب احتياجك.",
    enA: "Yes, we build websites and mobile apps that complete your system as needed.",
  },
];
