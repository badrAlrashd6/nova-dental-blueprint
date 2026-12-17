import type { L } from "./i18n";
import { pendingLabel } from "@/config/contact";

/** Fixed academic identity; editable public values come from Lovable Cloud. */
export const site = {
  short: { ar: "نوفا", en: "Nova" } as L,
  city: { ar: "دمشق، سوريا", en: "Damascus, Syria" } as L,
  currency: "SYP",
  pending: pendingLabel,
};

export const navLinks: { to: string; label: L }[] = [
  { to: "/", label: { ar: "الرئيسية", en: "Home" } },
  { to: "/about", label: { ar: "من نحن", en: "About" } },
  { to: "/services", label: { ar: "الخدمات", en: "Services" } },
  { to: "/doctors", label: { ar: "الأطباء", en: "Doctors" } },
  { to: "/testimonials", label: { ar: "آراء المرضى", en: "Testimonials" } },
  { to: "/faq", label: { ar: "الأسئلة الشائعة", en: "FAQ" } },
  { to: "/contact", label: { ar: "تواصل معنا", en: "Contact" } },
];

/**
 * Centralized bilingual UI dictionary.
 * Every visible string in the app resolves through this object (or the
 * bilingual content library in src/content/clinic.ts).
 */
export const ui = {
  // Actions
  book: { ar: "احجز موعد", en: "Book Appointment" } as L,
  bookNow: { ar: "احجز موعدك الآن", en: "Book Your Appointment" } as L,
  call: { ar: "اتصل الآن", en: "Call Now" } as L,
  whatsapp: { ar: "واتساب", en: "WhatsApp" } as L,
  learnMore: { ar: "اعرف المزيد", en: "Learn More" } as L,
  viewAll: { ar: "عرض الكل", en: "View All" } as L,
  allServices: { ar: "كل الخدمات", en: "All Services" } as L,
  allDoctors: { ar: "تعرّف على الفريق", en: "Meet the Team" } as L,
  readMore: { ar: "التفاصيل", en: "Details" } as L,
  back: { ar: "رجوع", en: "Back" } as L,
  home: { ar: "الرئيسية", en: "Home" } as L,
  send: { ar: "إرسال الطلب", en: "Send Request" } as L,
  sending: { ar: "جاري الإرسال...", en: "Sending..." } as L,

  // Generic labels
  demoClaims: {
    ar: "محتوى خيالي للعرض الأكاديمي فقط؛ الشخصيات والمؤهلات والسنوات والمرافق والإحصاءات والمراجعات والنتائج ليست حقائق موثقة. الصور توضيحية وليست لمرضى حقيقيين، ولا تُقدم خدمات علاجية.",
    en: "Fictional academic content only: people, credentials, years, facilities, statistics, reviews and outcomes are not verified facts. Images are illustrative, not real patients; no treatment services are offered.",
  } as L,
  demoItem: { ar: "بيانات خيالية للعرض فقط", en: "Fictional demonstration data" } as L,
  demoImage: {
    ar: "صورة توضيحية — ليست لعيادة أو مريض حقيقي",
    en: "Illustrative image — not a real clinic or patient",
  } as L,
  demoService: {
    ar: "مثال خيالي؛ الأوقات والنتائج ليست نصيحة طبية أو ضماناً للعلاج",
    en: "Fictional example; timings and outcomes are not medical advice or treatment guarantees",
  } as L,
  heroTitle: { ar: "عيادة نوفا لطب الأسنان", en: "Nova Dental Clinic" } as L,
  heroDesc: {
    ar: "تصور أكاديمي لعيادة أسنان خيالية في دمشق، سوريا؛ لا يمثل عيادة عاملة أو رعاية طبية فعلية.",
    en: "An academic concept for a fictional dental clinic in Damascus, Syria; not an operating clinic or a real healthcare service.",
  } as L,
  demoRating: { ar: "٤.٩ من ٥ — تقييم خيالي", en: "4.9/5 — fictional rating" } as L,
  errorTitle: { ar: "تعذر تحميل الصفحة", en: "This page didn't load" } as L,
  errorDesc: {
    ar: "حدث خطأ. يمكنك المحاولة مجدداً أو العودة للرئيسية.",
    en: "Something went wrong. Try again or return home.",
  } as L,
  retry: { ar: "حاول مجدداً", en: "Try again" } as L,
  notFound: { ar: "الصفحة غير موجودة", en: "Page not found" } as L,
  notFoundDesc: {
    ar: "الصفحة المطلوبة غير موجودة أو تم نقلها.",
    en: "The requested page does not exist or has moved.",
  } as L,
  primaryNav: { ar: "التنقل الرئيسي", en: "Primary navigation" } as L,
  mobileNav: { ar: "التنقل على الهاتف", en: "Mobile navigation" } as L,
  breadcrumb: { ar: "مسار التنقل", en: "Breadcrumb" } as L,

  demo: { ar: "محتوى تجريبي لأغراض العرض", en: "Demo content for presentation purposes" } as L,
  demoBadge: { ar: "مشروع أكاديمي تجريبي", en: "Academic demo project" } as L,
  demoPeople: {
    ar: "الشخصيات والمؤهلات والمراجعات والإحصاءات خيالية. الصور توضيحية وليست لمرضى حقيقيين.",
    en: "People, credentials, reviews and statistics are fictional. Images are illustrative, not real patients.",
  } as L,
  contactPendingNote: {
    ar: "بيانات التواصل غير متاحة. النموذج تجريبي ويحفظ الطلب للعرض فقط دون أي متابعة.",
    en: "Contact details are unavailable. The form is a demonstration; requests are stored for the demo only, with no follow-up.",
  } as L,
  demoLogos: {
    ar: "أسماء تجريبية فقط — لا شراكات فعلية",
    en: "Demo names only — no real partnerships",
  } as L,
  quickLinks: { ar: "روابط سريعة", en: "Quick Links" } as L,
  workingHours: { ar: "ساعات العمل", en: "Working Hours" } as L,
  closed: { ar: "مغلق", en: "Closed" } as L,
  contactUs: { ar: "تواصل معنا", en: "Contact" } as L,
  directions: { ar: "الاتجاهات", en: "Get Directions" } as L,
  services: { ar: "الخدمات", en: "Services" } as L,
  duration: { ar: "مدة العلاج", en: "Treatment time" } as L,
  recovery: { ar: "فترة التعافي", en: "Recovery" } as L,
  languagesLabel: { ar: "اللغات", en: "Languages" } as L,
  educationLabel: { ar: "المؤهلات", en: "Education" } as L,
  certificatesLabel: { ar: "الشهادات", en: "Certifications" } as L,
  menu: { ar: "القائمة", en: "Menu" } as L,
  openMenu: { ar: "فتح القائمة", en: "Open menu" } as L,
  closeMenu: { ar: "إغلاق القائمة", en: "Close menu" } as L,
  language: { ar: "اللغة", en: "Language" } as L,
  before: { ar: "قبل", en: "Before" } as L,
  after: { ar: "بعد", en: "After" } as L,
  dragToCompare: { ar: "اسحب للمقارنة", en: "Drag to compare" } as L,
  previous: { ar: "السابق", en: "Previous" } as L,
  next: { ar: "التالي", en: "Next" } as L,
  optional: { ar: "اختياري", en: "optional" } as L,
  rights: {
    ar: "© ٢٠٢٦ عيادة نوفا لطب الأسنان. جميع الحقوق محفوظة.",
    en: "© 2026 Nova Dental Clinic. All rights reserved.",
  } as L,
  licensed: {
    ar: "مشروع أكاديمي تجريبي — ليست عيادة عاملة فعلياً",
    en: "Academic demonstration project — not an operating clinic",
  } as L,

  // Home sections
  homeStatsEyebrow: { ar: "بالأرقام", en: "By the numbers" } as L,
  homeStatsTitle: {
    ar: "ثقة تُبنى مع كل ابتسامة",
    en: "Trust built one smile at a time",
  } as L,
  homeStatsDesc: {
    ar: "أرقام خيالية للعرض فقط وليست إحصاءات عيادة حقيقية.",
    en: "Fictional demonstration figures, not real clinic statistics.",
  } as L,
  whyEyebrow: { ar: "لماذا نوفا", en: "Why Nova" } as L,
  whyTitle: { ar: "تصور خيالي للرعاية", en: "A fictional care concept" } as L,
  whyDesc: {
    ar: "تفاصيل صغيرة كثيرة تصنع الفرق بين زيارة أسنان عادية وتجربة علاجية مريحة.",
    en: "Many small details separate an ordinary dental visit from a genuinely comfortable one.",
  } as L,
  servicesEyebrow: { ar: "خدماتنا", en: "Our Services" } as L,
  servicesTitle: { ar: "علاجات تغطي كل احتياجات ابتسامتك", en: "Treatments for every smile" } as L,
  servicesDesc: {
    ar: "أمثلة خيالية لعلاجات الأسنان للعرض الأكاديمي، وليست خدمات متاحة فعلياً.",
    en: "Fictional dental treatment examples for the academic demonstration, not available services.",
  } as L,
  doctorsEyebrow: { ar: "الفريق الطبي", en: "The Team" } as L,
  doctorsTitle: { ar: "شخصيات طبية خيالية", en: "Fictional clinician profiles" } as L,
  doctorsDesc: {
    ar: "شخصيات ومؤهلات وخبرات خيالية للعرض الأكاديمي فقط.",
    en: "Fictional people, credentials and experience for the academic demonstration only.",
  } as L,
  baEyebrow: { ar: "قبل وبعد", en: "Before & After" } as L,
  baTitle: { ar: "مقارنة ابتسامة توضيحية", en: "Illustrative smile comparison" } as L,
  baDesc: {
    ar: "صور توضيحية فقط وليست صور مريض أو نتيجة علاج حقيقية. لا تمثل ضماناً للنتائج.",
    en: "Illustrative images only, not a real patient or treatment outcome. Results are not guaranteed.",
  } as L,
  testiEyebrow: { ar: "آراء المرضى", en: "Patient Stories" } as L,
  testiTitle: { ar: "قصص مرضى خيالية", en: "Fictional patient stories" } as L,
  testiDesc: {
    ar: "قصص وتقييمات مكتوبة للعرض الأكاديمي وليست شهادات مرضى حقيقيين.",
    en: "Stories and ratings written for the academic demonstration, not real patient testimonials.",
  } as L,
  insurersEyebrow: { ar: "شركاء التأمين", en: "Insurance Partners" } as L,
  insurersTitle: { ar: "أسماء تأمين تجريبية", en: "Demo insurance names" } as L,
  insurersDesc: {
    ar: "الأسماء للعرض فقط؛ لا توجد شراكات أو تغطية تأمين فعلية.",
    en: "Names are illustrative only; no insurance partnerships or coverage are offered.",
  } as L,
  ctaTitle: {
    ar: "جاهز لابتسامة تستحقها؟",
    en: "Ready for the smile you deserve?",
  } as L,
  ctaDesc: {
    ar: "نموذج حجز أكاديمي فقط؛ يُحفظ الطلب للعرض التجريبي ولا يُؤكد أي موعد حقيقي.",
    en: "Academic booking demonstration only; requests are stored for the demo and no real appointment is confirmed.",
  } as L,
  experienceEyebrow: { ar: "تجربة المريض", en: "Patient Experience" } as L,
  experienceTitle: {
    ar: "زيارة تشبه الضيافة أكثر من العيادة",
    en: "A visit that feels more like hospitality",
  } as L,
  experienceDesc: {
    ar: "غرف وخدمات متخيلة ضمن قصة المشروع، وليست مرافق أو خدمات متاحة فعلياً.",
    en: "Imagined rooms and services within the project story, not actual available facilities or services.",
  } as L,

  // About page
  aboutHeroEyebrow: { ar: "من نحن", en: "About Us" } as L,
  aboutHeroTitle: { ar: "تصور عيادة نوفا في دمشق", en: "The Nova clinic concept in Damascus" } as L,
  aboutHeroDesc: {
    ar: "قصة ومرافق خيالية لعيادة نوفا، لأغراض العرض الأكاديمي فقط.",
    en: "A fictional story and facilities for Nova, for academic demonstration only.",
  } as L,
  storyTitle: { ar: "قصتنا", en: "Our Story" } as L,
  storyP1: {
    ar: "في القصة الخيالية بدأ المشروع عام ٢٠١٤ بغرفتي علاج ثم توسع إلى مساحة ١٢٠٠ متر مربع وثماني غرف. السنوات والمساحات والمرافق مختلقة للعرض فقط.",
    en: "In the fictional story, the clinic began in 2014 with two rooms and expanded to 1,200 m² with eight suites. Dates, dimensions and facilities are invented demonstration data.",
  } as L,
  storyP2: {
    ar: "تعرض القصة قيماً تصورية مثل التشخيص الأمين وخطة العلاج الواضحة، ولا تمثل التزامات عيادة فعلية.",
    en: "The story illustrates values such as honest diagnosis and clear treatment planning, not commitments from an actual clinic.",
  } as L,
  valuesEyebrow: { ar: "قيمنا", en: "Our Values" } as L,
  valuesTitle: { ar: "ما نلتزم به مع كل مريض", en: "What we commit to with every patient" } as L,
  timelineEyebrow: { ar: "مسيرتنا", en: "Milestones" } as L,
  timelineTitle: { ar: "محطات في طريق نوفا", en: "Milestones along the way" } as L,
  facilityEyebrow: { ar: "المركز", en: "The Centre" } as L,
  facilityTitle: {
    ar: "بيئة علاجية مصممة بعناية",
    en: "A carefully designed clinical environment",
  } as L,
  facilityDesc: {
    ar: "صور توضيحية لمرافق متخيلة، وليست توثيقاً لمقر عيادة حقيقية.",
    en: "Illustrative images of imagined facilities, not documentation of an actual clinic.",
  } as L,
  facilitySuite: { ar: "غرفة علاج خاصة", en: "Private treatment suite" } as L,
  facilityTech: { ar: "قسم التصوير الرقمي", en: "Digital imaging department" } as L,
  facilityTeam: { ar: "الفريق الطبي والتمريضي", en: "Clinical and nursing team" } as L,
  facilityCare: { ar: "رعاية المريض", en: "Patient care" } as L,

  // Services page
  servicesHeroEyebrow: { ar: "العلاجات", en: "Treatments" } as L,
  servicesHeroTitle: {
    ar: "خدماتنا العلاجية والتجميلية",
    en: "Our clinical and cosmetic services",
  } as L,
  servicesHeroDesc: {
    ar: "عشر خدمات في تصور خيالي؛ الأوقات والنتائج أمثلة وليست نصيحة طبية.",
    en: "Ten services in a fictional concept; timings and outcomes are examples, not medical advice.",
  } as L,
  benefitsLabel: { ar: "أبرز المزايا", en: "Key benefits" } as L,

  // Doctors page
  doctorsHeroEyebrow: { ar: "الأطباء", en: "Doctors" } as L,
  doctorsHeroTitle: { ar: "الفريق الطبي في نوفا", en: "The Nova clinical team" } as L,
  doctorsHeroDesc: {
    ar: "أربعة ملفات لشخصيات طبية خيالية؛ المؤهلات والخبرة ليست حقائق موثقة.",
    en: "Four fictional clinician profiles; qualifications and experience are not verified facts.",
  } as L,

  // Testimonials page
  testiHeroEyebrow: { ar: "تجارب المرضى", en: "Patient Stories" } as L,
  testiHeroTitle: { ar: "قصص ابتسامة خيالية", en: "Fictional smile stories" } as L,
  testiHeroDesc: {
    ar: "أسماء وصور وقصص وتقييمات توضيحية فقط، وليست مراجعات مرضى حقيقيين.",
    en: "Illustrative names, images, stories and ratings only, not real patient reviews.",
  } as L,

  // FAQ page
  faqHeroEyebrow: { ar: "الأسئلة الشائعة", en: "FAQ" } as L,
  faqHeroTitle: {
    ar: "إجابات لأكثر الأسئلة تكراراً",
    en: "Answers to the questions we hear most",
  } as L,
  faqHeroDesc: {
    ar: "إجابات توضيحية عن مشروع خيالي، وليست معلومات عن عيادة عاملة أو نصيحة طبية.",
    en: "Illustrative answers about a fictional project, not operating-clinic information or medical advice.",
  } as L,
  faqStillQuestion: { ar: "لديك سؤال آخر؟", en: "Still have a question?" } as L,
  faqStillDesc: {
    ar: "هذا مشروع أكاديمي دون خدمة تواصل أو رعاية فعلية. بيانات التواصل غير متاحة.",
    en: "This academic project provides no real contact or care service. Contact details are unavailable.",
  } as L,

  // Contact page
  contactHeroEyebrow: { ar: "تواصل معنا", en: "Contact" } as L,
  contactHeroTitle: {
    ar: "تواصل مع عيادة نوفا في دمشق",
    en: "Get in touch with Nova in Damascus",
  } as L,
  contactHeroDesc: {
    ar: "عيادة خيالية في دمشق، سوريا. بيانات التواصل وساعات العمل غير متاحة، والصور توضيحية فقط.",
    en: "A fictional clinic in Damascus, Syria. Contact details and hours are unavailable; images are illustrative only.",
  } as L,
  contactInfo: { ar: "معلومات التواصل", en: "Contact information" } as L,
  addressLabel: { ar: "العنوان", en: "Address" } as L,
  phoneLabel: { ar: "الهاتف", en: "Phone" } as L,
  emailLabel: { ar: "البريد الإلكتروني", en: "Email" } as L,
  emergencyLabel: { ar: "الطوارئ", en: "Emergency" } as L,
  mapTitle: { ar: "موقع المركز على الخريطة", en: "Clinic location on the map" } as L,

  // Booking form
  bookHeroEyebrow: { ar: "حجز موعد", en: "Booking" } as L,
  bookHeroTitle: { ar: "احجز موعدك في عيادة نوفا", en: "Book your appointment at Nova" } as L,
  bookHeroDesc: {
    ar: "مشروع أكاديمي تجريبي: استخدم بيانات خيالية فقط. يُحفظ الطلب في قاعدة بيانات العرض التجريبي، لكنه ليس موعداً حقيقياً ولن تكون هناك متابعة طبية.",
    en: "Academic demo: use fictional details only. Your request is stored in the demo database, but it is not a real appointment and there is no medical follow-up.",
  } as L,
  formTitle: { ar: "بيانات الحجز", en: "Appointment details" } as L,
  fullName: { ar: "الاسم الكامل", en: "Full name" } as L,
  fullNamePh: { ar: "مثال: نورة العنزي", en: "e.g. Noura Al-Anzi" } as L,
  phoneField: { ar: "رقم الهاتف", en: "Phone number" } as L,
  phonePh: { ar: "أدخل رقم الهاتف للتجربة", en: "Enter a phone number for the demo" } as L,
  emailField: { ar: "البريد الإلكتروني", en: "Email address" } as L,
  emailPh: { ar: "name@example.com", en: "name@example.com" } as L,
  serviceField: { ar: "الخدمة المطلوبة", en: "Treatment" } as L,
  servicePh: { ar: "اختر الخدمة", en: "Select a treatment" } as L,
  doctorField: { ar: "الطبيب المفضل", en: "Preferred doctor" } as L,
  doctorAny: { ar: "أي طبيب متاح", en: "Any available doctor" } as L,
  dateField: { ar: "التاريخ المفضل", en: "Preferred date" } as L,
  timeField: { ar: "الوقت المفضل", en: "Preferred time" } as L,
  timePh: { ar: "اختر الوقت", en: "Select a time" } as L,
  notesField: { ar: "ملاحظات إضافية", en: "Additional notes" } as L,
  notesPh: {
    ar: "ملاحظة قصيرة (بدون أي تفاصيل طبية أو تاريخ مرضي)",
    en: "Short note (no medical details or health history)",
  } as L,
  errName: { ar: "يرجى إدخال الاسم الكامل", en: "Please enter your full name" } as L,
  errPhone: { ar: "يرجى إدخال رقم هاتف صحيح", en: "Please enter a valid phone number" } as L,
  errEmail: { ar: "يرجى إدخال بريد إلكتروني صحيح", en: "Please enter a valid email address" } as L,
  errService: { ar: "يرجى اختيار الخدمة", en: "Please select a treatment" } as L,
  errDate: { ar: "يرجى اختيار التاريخ", en: "Please choose a date" } as L,
  errTime: { ar: "يرجى اختيار الوقت", en: "Please choose a time" } as L,
  successTitle: { ar: "تم حفظ طلبك التجريبي", en: "Your demo request was saved" } as L,
  successDesc: {
    ar: "تم تسجيل الطلب في قاعدة بيانات المشروع الأكاديمي. هذا ليس موعداً حقيقياً ولن يتواصل معك أحد.",
    en: "The request was recorded in the academic project's database. This is not a real appointment and no one will contact you.",
  } as L,
  errNote: {
    ar: "الملاحظة طويلة جداً (٥٠٠ حرف كحد أقصى)",
    en: "Note is too long (500 characters max)",
  } as L,
  errDateRange: {
    ar: "اختر تاريخاً من اليوم وحتى ١٨٠ يوماً قادمة",
    en: "Choose a date from today up to 180 days ahead",
  } as L,
  errSubmit: {
    ar: "تعذّر حفظ الطلب الآن. لم يُحفظ شيء؛ يرجى المحاولة مرة أخرى.",
    en: "We couldn't save your request right now. Nothing was saved; please try again.",
  } as L,
  errCheckFields: {
    ar: "يرجى مراجعة الحقول المحددة",
    en: "Please review the highlighted fields",
  } as L,
  bookAnother: { ar: "حجز موعد آخر", en: "Book another appointment" } as L,
  bookAside1: {
    ar: "نموذج تجريبي دون تأكيد موعد",
    en: "Demo form; no appointment confirmation",
  } as L,
  bookAside2: { ar: "استخدم بيانات خيالية فقط", en: "Use fictional details only" } as L,
  bookAside3: {
    ar: "يُحفظ الطلب للعرض التجريبي فقط؛ لا تُدخل معلومات طبية",
    en: "Requests are stored for the demo only; don't enter medical information",
  } as L,
  bookAside4: { ar: "لا توجد خدمة علاجية فعلية", en: "No real treatment service is offered" } as L,
  prefer: { ar: "تفضل الحجز مباشرة؟", en: "Prefer to book directly?" } as L,
};

/** Fictional options for the demo form, not opening hours or real availability. */
export const timeSlots: { value: string; label: L }[] = [
  { value: "09:00", label: { ar: "٩:٠٠ صباحاً", en: "9:00 AM" } },
  { value: "10:30", label: { ar: "١٠:٣٠ صباحاً", en: "10:30 AM" } },
  { value: "12:00", label: { ar: "١٢:٠٠ ظهراً", en: "12:00 PM" } },
  { value: "14:00", label: { ar: "٢:٠٠ مساءً", en: "2:00 PM" } },
  { value: "16:00", label: { ar: "٤:٠٠ مساءً", en: "4:00 PM" } },
  { value: "18:00", label: { ar: "٦:٠٠ مساءً", en: "6:00 PM" } },
  { value: "20:00", label: { ar: "٨:٠٠ مساءً", en: "8:00 PM" } },
];

/** Copy for the private administrator area. */
export const adminUi = {
  completingSignIn: { ar: "جارٍ إكمال تسجيل الدخول...", en: "Completing sign-in..." } as L,
  callbackError: {
    ar: "تعذّر إكمال الدخول. قد يكون الرابط منتهياً أو مستخدماً. اطلب رابطاً جديداً وافتح أحدث رسالة مرة واحدة.",
    en: "Couldn't complete sign-in. The link may have expired or been used. Request a new link and open the latest email once.",
  } as L,
  requestNewLink: { ar: "اطلب رابط دخول جديداً", en: "Request a new sign-in link" } as L,
  loginTitle: { ar: "دخول المسؤول", en: "Administrator sign-in" } as L,
  loginDesc: {
    ar: "منطقة خاصة بمسؤول المشروع فقط. لا يوجد تسجيل حسابات جديدة.",
    en: "Private area for the project administrator only. New account registration is not available.",
  } as L,
  emailLabel: { ar: "البريد الإلكتروني", en: "Email address" } as L,
  sendLink: { ar: "أرسل رابط الدخول", en: "Send sign-in link" } as L,
  sendingLink: { ar: "جارٍ الإرسال...", en: "Sending..." } as L,
  linkSent: {
    ar: "إذا كان هذا البريد مخولاً، فستصلك رسالة تحتوي رابط الدخول. افتح الرابط على هذا الجهاز.",
    en: "If this email is authorized, you'll receive a sign-in link. Open it on this device.",
  } as L,
  linkError: {
    ar: "تعذّر إرسال الرابط الآن. حاول مرة أخرى بعد قليل.",
    en: "Couldn't send the link right now. Please try again shortly.",
  } as L,
  invalidEmail: {
    ar: "يرجى إدخال بريد إلكتروني صحيح",
    en: "Please enter a valid email address",
  } as L,
  dashboardTitle: { ar: "طلبات المواعيد", en: "Appointment requests" } as L,
  dashboardDesc: {
    ar: "بيانات تجريبية لمشروع أكاديمي؛ لا تمثل مرضى أو مواعيد حقيقية.",
    en: "Demo data for an academic project; not real patients or appointments.",
  } as L,
  signOut: { ar: "تسجيل الخروج", en: "Sign out" } as L,
  checking: { ar: "جارٍ التحقق من الصلاحية...", en: "Checking access..." } as L,
  forbiddenTitle: { ar: "غير مصرح", en: "Not authorized" } as L,
  forbiddenDesc: {
    ar: "هذا الحساب لا يملك صلاحية الوصول إلى لوحة الإدارة.",
    en: "This account does not have access to the admin dashboard.",
  } as L,
  total: { ar: "الإجمالي", en: "Total" } as L,
  all: { ar: "الكل", en: "All" } as L,
  search: { ar: "ابحث بالاسم أو الهاتف أو البريد", en: "Search by name, phone or email" } as L,
  loading: { ar: "جارٍ التحميل...", en: "Loading..." } as L,
  empty: { ar: "لا توجد طلبات مطابقة.", en: "No matching requests." } as L,
  loadError: {
    ar: "تعذّر تحميل الطلبات. حاول مرة أخرى.",
    en: "Couldn't load requests. Please try again.",
  } as L,
  retry: { ar: "إعادة المحاولة", en: "Try again" } as L,
  colName: { ar: "الاسم", en: "Name" } as L,
  colWhen: { ar: "الموعد المطلوب", en: "Requested slot" } as L,
  colService: { ar: "الخدمة", en: "Treatment" } as L,
  colStatus: { ar: "الحالة", en: "Status" } as L,
  colReceived: { ar: "تاريخ الاستلام", en: "Received" } as L,
  details: { ar: "تفاصيل الطلب", en: "Request details" } as L,
  view: { ar: "عرض", en: "View" } as L,
  phone: { ar: "الهاتف", en: "Phone" } as L,
  email: { ar: "البريد", en: "Email" } as L,
  doctor: { ar: "الطبيب", en: "Doctor" } as L,
  note: { ar: "ملاحظة", en: "Note" } as L,
  language: { ar: "لغة الطلب", en: "Request language" } as L,
  none: { ar: "—", en: "—" } as L,
  anyDoctor: { ar: "أي طبيب", en: "Any doctor" } as L,
  changeStatus: { ar: "تغيير الحالة", en: "Change status" } as L,
  statusSaved: { ar: "تم تحديث الحالة", en: "Status updated" } as L,
  statusError: { ar: "تعذّر تحديث الحالة", en: "Couldn't update status" } as L,
  delete: { ar: "حذف", en: "Delete" } as L,
  deleteTitle: { ar: "حذف هذا الطلب؟", en: "Delete this request?" } as L,
  deleteDesc: {
    ar: "سيُحذف الطلب نهائياً ولا يمكن التراجع عن ذلك.",
    en: "The request will be permanently deleted. This can't be undone.",
  } as L,
  cancel: { ar: "إلغاء", en: "Cancel" } as L,
  deleted: { ar: "تم حذف الطلب", en: "Request deleted" } as L,
  deleteError: { ar: "تعذّر حذف الطلب", en: "Couldn't delete request" } as L,
  status: {
    pending: { ar: "قيد الانتظار", en: "Pending" } as L,
    confirmed: { ar: "مؤكد", en: "Confirmed" } as L,
    cancelled: { ar: "ملغى", en: "Cancelled" } as L,
    completed: { ar: "مكتمل", en: "Completed" } as L,
  },
};

/** Bilingual copy for the Phase 3 admin CMS. */
export const adminCmsUi = {
  contentTitle: { ar: "محتوى الموقع والأسئلة", en: "Site content & FAQs" } as L,
  contentDesc: {
    ar: "التعديلات النصية تنشر مباشرة. لا يمكن تعديل الإفصاح الأكاديمي.",
    en: "Text edits are published immediately. The academic disclosure cannot be edited.",
  } as L,
  heroTitle: { ar: "عنوان الصفحة الرئيسية", en: "Homepage title" } as L,
  heroDescription: { ar: "وصف الصفحة الرئيسية", en: "Homepage description" } as L,
  storyOne: { ar: "قصتنا — الفقرة الأولى", en: "About story — first paragraph" } as L,
  storyTwo: { ar: "قصتنا — الفقرة الثانية", en: "About story — second paragraph" } as L,
  ctaTitle: { ar: "عنوان دعوة الحجز", en: "Booking call-to-action title" } as L,
  ctaDescription: { ar: "وصف دعوة الحجز", en: "Booking call-to-action description" } as L,
  valueAr: { ar: "النص بالعربية", en: "Arabic text" } as L,
  valueEn: { ar: "النص بالإنجليزية", en: "English text" } as L,
  faqsTitle: { ar: "الأسئلة الشائعة", en: "FAQs" } as L,
  addFaq: { ar: "إضافة سؤال", en: "Add FAQ" } as L,
  newFaq: { ar: "سؤال جديد (غير منشور افتراضياً)", en: "New FAQ (unpublished by default)" } as L,
  noFaqs: { ar: "لا توجد أسئلة منشورة.", en: "No published FAQs." } as L,
  noAdminFaqs: {
    ar: "لا توجد أسئلة بعد. أضف السؤال الأول.",
    en: "No FAQs yet. Add the first one.",
  } as L,
  categoryAr: { ar: "التصنيف بالعربية", en: "Arabic category" } as L,
  categoryEn: { ar: "التصنيف بالإنجليزية", en: "English category" } as L,
  questionAr: { ar: "السؤال بالعربية", en: "Arabic question" } as L,
  questionEn: { ar: "السؤال بالإنجليزية", en: "English question" } as L,
  answerAr: { ar: "الإجابة بالعربية", en: "Arabic answer" } as L,
  answerEn: { ar: "الإجابة بالإنجليزية", en: "English answer" } as L,
  published: { ar: "منشور على الموقع العام", en: "Published on the public site" } as L,
  sortOrder: { ar: "ترتيب العرض (الأصغر أولاً)", en: "Display order (lowest first)" } as L,
  deleteFaq: { ar: "حذف السؤال", en: "Delete FAQ" } as L,
  deleteFaqTitle: { ar: "حذف هذا السؤال؟", en: "Delete this FAQ?" } as L,
  deleteFaqDesc: {
    ar: "سيحذف السؤال نهائياً من الموقع. لا يمكن التراجع.",
    en: "This permanently removes the FAQ from the site. This cannot be undone.",
  } as L,
  deleted: { ar: "تم الحذف.", en: "Deleted." } as L,
  previous: { ar: "السابق", en: "Previous" } as L,
  next: { ar: "التالي", en: "Next" } as L,
  notProvided: { ar: "غير متوفر", en: "Not provided" } as L,
  areaTitle: { ar: "إدارة موقع نوفا", en: "Nova site management" } as L,
  navOverview: { ar: "نظرة عامة", en: "Overview" } as L,
  navBookings: { ar: "المواعيد", en: "Bookings" } as L,
  navSettings: { ar: "بيانات العيادة", en: "Clinic settings" } as L,
  navServices: { ar: "الخدمات", en: "Services" } as L,
  navDoctors: { ar: "الفريق", en: "Team" } as L,
  navContent: { ar: "المحتوى والأسئلة", en: "Content & FAQs" } as L,
  overviewTitle: { ar: "نظرة عامة", en: "Overview" } as L,
  overviewDesc: {
    ar: "ملخص طلبات المواعيد التجريبية وآخر النشاطات.",
    en: "A summary of demo appointment requests and recent activity.",
  } as L,
  recentTitle: { ar: "أحدث الطلبات", en: "Recent requests" } as L,
  recentDesc: {
    ar: "آخر خمسة طلبات مستلمة.",
    en: "The five most recently received requests.",
  } as L,
  viewBookings: { ar: "إدارة المواعيد", en: "Manage bookings" } as L,
  noRecent: { ar: "لا توجد طلبات بعد.", en: "No requests yet." } as L,
  settingsTitle: { ar: "بيانات العيادة", en: "Clinic settings" } as L,
  settingsDesc: {
    ar: "تظهر القيم المحفوظة على الموقع العام بالعربية والإنجليزية.",
    en: "Saved values appear on the public site in Arabic and English.",
  } as L,
  profileSection: { ar: "الهوية والوصف", en: "Identity and description" } as L,
  contactSection: { ar: "بيانات التواصل", en: "Contact details" } as L,
  socialSection: { ar: "الموقع والروابط الاجتماعية", en: "Map and social links" } as L,
  hoursSection: { ar: "ساعات العمل", en: "Opening hours" } as L,
  nameAr: { ar: "الاسم بالعربية", en: "Arabic name" } as L,
  nameEn: { ar: "الاسم بالإنجليزية", en: "English name" } as L,
  taglineAr: { ar: "الشعار بالعربية", en: "Arabic tagline" } as L,
  taglineEn: { ar: "الشعار بالإنجليزية", en: "English tagline" } as L,
  descriptionAr: { ar: "الوصف بالعربية", en: "Arabic description" } as L,
  descriptionEn: { ar: "الوصف بالإنجليزية", en: "English description" } as L,
  addressAr: { ar: "العنوان بالعربية", en: "Arabic address" } as L,
  addressEn: { ar: "العنوان بالإنجليزية", en: "English address" } as L,
  phone: { ar: "الهاتف", en: "Phone" } as L,
  whatsapp: { ar: "واتساب", en: "WhatsApp" } as L,
  email: { ar: "البريد الإلكتروني", en: "Email" } as L,
  mapUrl: { ar: "رابط الخريطة", en: "Map URL" } as L,
  instagram: { ar: "إنستغرام", en: "Instagram" } as L,
  facebook: { ar: "فيسبوك", en: "Facebook" } as L,
  x: { ar: "إكس", en: "X" } as L,
  save: { ar: "حفظ التغييرات", en: "Save changes" } as L,
  saving: { ar: "جارٍ الحفظ...", en: "Saving..." } as L,
  saved: { ar: "تم حفظ التغييرات.", en: "Changes saved." } as L,
  saveError: { ar: "تعذر الحفظ. حاول مرة أخرى.", en: "Could not save. Please try again." } as L,
  validationError: {
    ar: "راجع الحقول المدخلة وحاول مجدداً.",
    en: "Review the entered fields and try again.",
  } as L,
  opensAt: { ar: "وقت الفتح", en: "Opens at" } as L,
  closesAt: { ar: "وقت الإغلاق", en: "Closes at" } as L,
  closed: { ar: "مغلق", en: "Closed" } as L,
  saveDay: { ar: "حفظ اليوم", en: "Save day" } as L,
  removeHours: { ar: "إزالة الساعات", en: "Remove hours" } as L,
  removeHoursTitle: { ar: "إزالة ساعات هذا اليوم؟", en: "Remove this day's hours?" } as L,
  removeHoursDesc: {
    ar: "سيعود اليوم إلى حالة غير متوفر بدلاً من عرض أوقات محفوظة.",
    en: "The day will return to not provided instead of showing saved times.",
  } as L,
  cancel: { ar: "إلغاء", en: "Cancel" } as L,
  hoursSaved: { ar: "تم حفظ ساعات اليوم.", en: "Day hours saved." } as L,
  hoursDeleted: { ar: "تمت إزالة ساعات اليوم.", en: "Day hours removed." } as L,
  demoSettingsNote: {
    ar: "تبقى البيانات الفارغة معلنة كغير متوفرة. لا تستخدم بيانات اتصال أو ادعاءات طبية غير موثقة.",
    en: "Empty values remain marked as not provided. Do not use unverified contact details or medical claims.",
  } as L,
};
