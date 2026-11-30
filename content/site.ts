/**
 * All editable text, products, gallery items and contact details live here.
 * Values that start with "TODO" are hidden on the website until you replace them.
 */

export const contact = {
  phoneDisplay: "0771 133 8111",
  phoneInternational: "+9647711338111",
  whatsappNumber: "9647711338111",
  facebook: "https://www.facebook.com/AJACOMPANY8/",
  // TODO: confirm the handle. The old site linked to instagram.com/a.j.a_iq
  instagram: "https://www.instagram.com/a.j.a_iq.co/",
  email: "TODO_EMAIL", // TODO: real email address
  address: "TODO_ADDRESS", // TODO: street address
  city: "TODO_CITY", // TODO: city
  workingHours: "TODO_HOURS", // TODO: working hours
};

/** Feature switches. Turn on only when the data is real. */
export const flags = {
  testimonials: false,
  stats: false,
};

export const seo = {
  title: "AJA | تصميم وتصنيع عربات الطعام المتنقلة والأكشاك في العراق",
  description:
    "أول شركة عراقية متخصصة في تصميم وتصنيع العربات المتنقلة وعربات الطعام والأكشاك والبوثات بكل المقاسات، مع صيانة مجانية لمدة سنة. تواصل معنا عبر واتساب.",
  siteName: "شركة AJA",
  ogImageAlt: "شعار شركة AJA بجانب تصميم عربة طعام متنقلة",
};

export const messages = {
  general: "مرحبا، أريد الاستفسار عن عربة لمشروعي",
  quote: "مرحبا، أريد عرض سعر",
  product: (name: string) => `مرحبا، أريد الاستفسار عن ${name}`,
};

export const nav = {
  links: [
    { href: "#home", label: "الرئيسية" },
    { href: "#products", label: "منتجاتنا" },
    { href: "#process", label: "كيف نعمل" },
    { href: "#gallery", label: "أعمالنا" },
    { href: "#about", label: "من نحن" },
    { href: "#contact", label: "تواصل" },
  ],
  cta: "اطلب عرض سعر",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  menuTitle: "القائمة",
  homeLabel: "شركة AJA - الصفحة الرئيسية",
  skip: "انتقل إلى المحتوى",
};

export const hero = {
  eyebrow: "أول شركة عراقية متخصصة",
  title: "مشروعك من فكرة",
  titleHighlight: "إلى واقع",
  subtitle:
    "نصمّم ونصنّع العربات المتنقلة وعربات الطعام والأكشاك بكل المقاسات والأشكال، حتى تبدأ مشروعك بخطوة واثقة.",
  primaryCta: "تواصل عبر واتساب",
  secondaryCta: "شاهد أعمالنا",
  trust: ["تصميم + تصنيع + تركيب", "صيانة مجانية لمدة سنة", "جميع المقاسات"],
  carouselLabel: "نماذج من تصاميم عربات الطعام",
  showSlide: "عرض التصميم رقم",
  pause: "إيقاف التبديل التلقائي",
  play: "تشغيل التبديل التلقائي",
  slides: [
    { image: "food-truck-yellow", alt: "تصميم عربة طعام صفراء ووردية مع نافذة بيع ودرج جانبي" },
    { image: "food-truck-blue", alt: "تصميم عربة طعام بيضاء بخطوط زرقاء ونافذة بيع واسعة" },
    { image: "food-truck-silver", alt: "تصميم عربة طعام فضية بواجهة منحنية" },
    { image: "food-truck-teal", alt: "تصميم عربة طعام سوداء وفيروزية مع مظلة فوق نافذة البيع" },
  ],
};

export const products = {
  eyebrow: "منتجاتنا",
  title: "اختر مشروعك، ونصمّم لك عربته",
  subtitle: "كل منتج يُفصَّل حسب فكرتك ومقاسك.",
  cta: "اطلب تصميمك",
  moreTitle: "ونصنع أيضاً",
  items: [
    {
      name: "عربة مطعم متنقلة",
      title: "عربات المطاعم",
      english: "Food Trucks",
      text: "مطبخ على عجلات بتصميم يلفت الزبائن.",
      image: "food-truck-teal",
      alt: "تصميم عربة مطعم متنقلة باللونين الأسود والفيروزي",
      featured: true,
    },
    {
      name: "عربة كوفي",
      title: "عربات الكوفي",
      text: "ركن قهوة أنيق تنقله إلى حيث زبائنك.",
      image: "coffee-truck",
      alt: "تصميم شاحنة قهوة متنقلة بألوان خضراء",
    },
    {
      name: "كشك",
      title: "الأكشاك",
      text: "أكشاك بكل المقاسات، مع أغطية مفصّلة على قياس كشكك.",
      image: "waffle-kiosk",
      alt: "نموذج كشك خشبي لبيع الوافل مع واجهة عرض",
    },
    {
      name: "بوث معارض",
      title: "بوثات المعارض",
      text: "بوث يُبرز علامتك في المعارض والفعاليات.",
      image: "exhibition-booth",
      alt: "نموذج بوث معارض باللونين الأصفر والأسود",
    },
    {
      name: "عربة دراجة",
      title: "عربات الدراجة",
      text: "عربة خفيفة على دراجة، بداية بسيطة لمشروعك.",
      image: "bicycle-coffee-cart",
      alt: "نموذج عربة قهوة مثبتة على دراجة هوائية",
    },
  ],
  more: [
    { label: "حلاقة", name: "عربة حلاقة" },
    { label: "مكتبة", name: "عربة مكتبة" },
    { label: "آيس كريم", name: "عربة آيس كريم" },
    { label: "استديو تصوير", name: "عربة استديو تصوير" },
    { label: "ميني ماركت", name: "عربة ميني ماركت" },
  ],
};

export const howWeWork = {
  eyebrow: "كيف نعمل",
  title: "خمس خطوات من الفكرة إلى التشغيل",
  subtitle: "نرافقك من أول رسمة حتى ما بعد التسليم.",
  badge: "سنة صيانة مجانية",
  steps: [
    { title: "التصميم", text: "نسمع فكرتك ونرسم تصميماً يناسب مشروعك." },
    { title: "الهندسة", text: "نحدد المقاسات والتجهيزات والتفاصيل الفنية." },
    { title: "التصنيع", text: "ننفّذ العربة بعناية وجودة عالية." },
    { title: "التركيب", text: "نركّب التجهيزات ونتأكد أن كل شيء جاهز للعمل." },
    { title: "خدمة ما بعد البيع", text: "نبقى معك بعد التسليم، مع صيانة مجانية لمدة سنة." },
  ],
};

export const interior = {
  eyebrow: "من الداخل",
  title: "تجهيز داخلي يناسب طبيعة عملك",
  text: "أسطح عمل، ومغسلة، ونقاط كهرباء مرتبة حسب مشروعك. اسألنا عن التجهيزات المتاحة.",
  points: ["أسطح ستانلس ستيل سهلة التنظيف", "ترتيب نقاط الكهرباء والماء", "توزيع يسهّل الحركة أثناء العمل"],
  image: "truck-interior",
  alt: "نموذج لتجهيز داخلي لعربة مطعم بأسطح ستانلس ستيل ومغسلة",
  caption: "صورة توضيحية",
  cta: "اسأل عن التجهيزات",
  message: "مرحبا، أريد الاستفسار عن التجهيزات الداخلية للعربة",
};

export type GalleryCategory = "trucks" | "kiosks" | "booths" | "carts";
/**
 * "built"  = a finished AJA project (shown as "مشروع منفذ")
 * "design" = an AJA 3D design
 * "sample" = an illustrative reference image, not AJA work
 */
export type GalleryKind = "built" | "design" | "sample";

export const gallery = {
  eyebrow: "أعمالنا",
  title: "تصاميم ونماذج تلهم مشروعك",
  subtitle: "اضغط على أي صورة لتكبيرها، ثم أرسل لنا ما أعجبك.",
  all: "الكل",
  filtersLabel: "تصفية الصور",
  open: "تكبير الصورة",
  close: "إغلاق",
  next: "الصورة التالية",
  previous: "الصورة السابقة",
  askAbout: "أريد مثل هذا",
  categories: [
    { id: "trucks", label: "عربات الطعام" },
    { id: "kiosks", label: "أكشاك" },
    { id: "booths", label: "بوثات" },
    { id: "carts", label: "عربات" },
  ] satisfies { id: GalleryCategory; label: string }[],
  kindLabels: { built: "مشروع منفذ", design: "تصميم", sample: "نموذج" } satisfies Record<GalleryKind, string>,
  // TODO: add photos of real AJA projects and mark them kind: "built".
  items: [
    { image: "food-truck-yellow", title: "عربة طعام صفراء", category: "trucks", kind: "design" },
    { image: "food-truck-blue", title: "عربة طعام بخطوط زرقاء", category: "trucks", kind: "design" },
    { image: "food-truck-silver", title: "عربة طعام منحنية", category: "trucks", kind: "design" },
    { image: "food-truck-teal", title: "عربة طعام سوداء وفيروزية", category: "trucks", kind: "design" },
    // TODO: confirm whether this trailer was built by AJA (it carries another company's logo).
    { image: "trailer-photo", title: "مقطورة بيع بيضاء", category: "trucks", kind: "sample" },
    { image: "waffle-kiosk", title: "كشك وافل", category: "kiosks", kind: "sample" },
    { image: "exhibition-booth", title: "بوث معارض", category: "booths", kind: "sample" },
    { image: "bicycle-coffee-cart", title: "عربة قهوة على دراجة", category: "carts", kind: "sample" },
  ] satisfies { image: string; title: string; category: GalleryCategory; kind: GalleryKind }[],
};

export const why = {
  eyebrow: "لماذا AJA",
  title: "شريكك في بداية مشروعك",
  features: [
    { icon: "award", title: "أول شركة عراقية متخصصة", text: "تركيزنا على تصميم وتصنيع العربات المتنقلة والأكشاك." },
    { icon: "ruler", title: "تصميم حسب طلبك", text: "المقاس والشكل والألوان بما يناسب فكرتك." },
    { icon: "leaf", title: "صديقة للبيئة", text: "طوّرنا جيلاً جديداً من العربات المتنقلة الصديقة للبيئة." },
    { icon: "wrench", title: "صيانة مجانية سنة كاملة", text: "نبقى معك بعد التسليم لمدة سنة دون أجور صيانة." },
  ] as const,
  // TODO: fill in real numbers, then set flags.stats = true.
  stats: [
    { value: "TODO", label: "مشروع منفذ" },
    { value: "TODO", label: "سنوات الخبرة" },
  ],
};

export const about = {
  eyebrow: "من نحن",
  title: "صناعة عراقية تفتح باب العمل",
  text: "AJA شركة عراقية تصمّم وتصنّع العربات المتنقلة والأكشاك والبوثات بكل المقاسات والأشكال. نعمل مع كل زبون خطوة بخطوة، ونساعد الشباب والشابات والخريجين على بدء مشاريعهم الخاصة.",
  image: "street-food-truck",
  alt: "عربة طعام متنقلة كبيرة باللونين الأخضر والأصفر متوقفة في الشارع",
  cards: [
    {
      icon: "eye",
      title: "رؤيتنا",
      text: "أن نكون الشركة الرائدة والخيار الأول لمن يبحث عن عربة متنقلة أو كشك، بعمل جماعي وجودة ثابتة.",
    },
    {
      icon: "target",
      title: "مهمتنا",
      text: "إنتاج منتجات عالية الجودة بأسعار تنافسية وتطويرها باستمرار، وخلق فرص عمل بمساعدة الشباب على فتح مشاريعهم.",
    },
    {
      icon: "trending",
      title: "أهدافنا",
      text: "تحسين مستمر ونمو في صناعة العربات المتنقلة، بما ينفع زبائننا وموظفينا ومجتمعنا.",
    },
  ] as const,
};

export const manager = {
  eyebrow: "كلمة مدير المشروع",
  quote:
    "هدفنا أن نخلق فرص عمل للشباب والخريجين، ونساعدهم على فتح مشاريعهم. وصلنا إلى ثقة نفخر بها بفضل فريق كفوء وزبائن منحونا ثقتهم. نعمل معاً لبناء مستقبل قوي ومزدهر.",
  name: "السيد أحمد",
  role: "مدير المشروع - شركة AJA",
  image: "manager-ahmed",
  alt: "صورة السيد أحمد مدير المشروع",
};

export const testimonials = {
  eyebrow: "آراء زبائننا",
  title: "ماذا يقول أصحاب المشاريع",
  // TODO: add real reviews only, then set flags.testimonials = true.
  items: [] as { quote: string; name: string; project: string }[],
};

export const faq = {
  eyebrow: "أسئلة شائعة",
  title: "قبل أن تسألنا",
  items: [
    {
      question: "كم يستغرق التصنيع؟",
      // TODO: add the typical production time.
      answer: "تعتمد المدة على حجم العربة وتجهيزاتها. راسلنا على واتساب بفكرتك لنحدد لك المدة.",
    },
    {
      question: "هل يمكن تصميم عربة بمقاس خاص؟",
      answer: "نعم. نصمّم ونصنّع العربات والأكشاك بكل المقاسات والأشكال حسب طلبك.",
    },
    {
      question: "هل التوصيل متاح لكل المحافظات؟",
      // TODO: confirm delivery coverage and fees.
      answer: "راسلنا على واتساب واذكر محافظتك لنوضح لك خيارات التوصيل.",
    },
    {
      question: "ماذا تشمل الصيانة المجانية؟",
      // TODO: list what the free maintenance covers and excludes.
      answer: "نقدّم صيانة مجانية لمدة سنة. اسألنا عن تفاصيل ما تشمله قبل الطلب.",
    },
    {
      question: "كيف أحصل على عرض سعر؟",
      answer: "أرسل لنا على واتساب نوع مشروعك والمقاس التقريبي ومحافظتك، ونرد عليك بالتفاصيل.",
    },
  ],
};

export const finalCta = {
  title: "جاهز تبدأ مشروعك؟",
  text: "راسلنا هسه على واتساب وخبّرنا بفكرتك.",
  whatsapp: "تواصل عبر واتساب",
  call: "اتصل بنا",
};

export const footer = {
  line: "تصميم وتصنيع العربات المتنقلة وعربات الطعام والأكشاك في العراق.",
  linksTitle: "روابط سريعة",
  contactTitle: "تواصل معنا",
  followTitle: "تابعنا",
  whatsapp: "واتساب",
  facebook: "فيسبوك",
  instagram: "إنستغرام",
  rights: "جميع الحقوق محفوظة",
  company: "شركة AJA",
};

export const floatingWhatsapp = { label: "راسلنا على واتساب" };

export const notFound = { title: "الصفحة غير موجودة", back: "العودة إلى الرئيسية" };
