// كل الصور هنا عبارة عن صور بديلة (placeholder) قابلة للاستبدال بصور حقيقية للعقار لاحقًا.
// All images are swappable placeholder stock photography — replace with real property photography later.

export const galleryImages = [
  {
    id: "facade",
    src: "https://picsum.photos/seed/athar-facade/1200/900",
    caption: "الواجهة الخارجية",
  },
  {
    id: "courtyard",
    src: "https://picsum.photos/seed/athar-courtyard/1200/900",
    caption: "الفناء الداخلي",
  },
  {
    id: "palms",
    src: "https://picsum.photos/seed/athar-palms/1200/900",
    caption: "بستان النخيل",
  },
  {
    id: "entrance",
    src: "https://picsum.photos/seed/athar-entrance/1200/900",
    caption: "المدخل",
  },
  {
    id: "majlis",
    src: "https://picsum.photos/seed/athar-majlis/1200/900",
    caption: "مجلس الضيافة",
  },
];

export const experiences = [
  {
    id: "dining",
    title: "المائدة النجدية",
    description:
      "أطباق نجدية أصيلة تُقدّم على أواني فخارية، وسط أجواء هادئة تستحضر مجالس الدرعية القديمة.",
    image: "https://picsum.photos/seed/athar-dining/1600/1200",
  },
  {
    id: "clay-spa",
    title: "الحمّام الطيني",
    description:
      "طقوس استرخاء تقليدية بالطين والزيوت العطرية، موروثة من عادات أهل نجد في العناية بالجسد.",
    image: "https://picsum.photos/seed/athar-spa/1600/1200",
  },
  {
    id: "stars",
    title: "مجلس النجوم",
    description:
      "أمسية بدوية تحت سماء الدرعية الصافية، يروي فيها راوٍ محلي حكايات النجوم والصحراء.",
    image: "https://picsum.photos/seed/athar-stars/1600/1200",
  },
];

export const rooms = [
  {
    id: "clay-suite",
    name: "جناح الطين",
    description: "جدران طينية أصلية، مدفأة حجرية، تراس يطل على وادي حنيفة.",
    price: 3200,
    image: "https://picsum.photos/seed/athar-room-clay/1600/1100",
  },
  {
    id: "palm-suite",
    name: "جناح النخيل",
    description: "يطل على بستان نخيل خاص، بمسبح صغير ملاصق للتراس.",
    price: 4800,
    image: "https://picsum.photos/seed/athar-room-palm/1600/1100",
  },
  {
    id: "athar-house",
    name: "بيت الأثر",
    description: "أكبر المساكن، معزول تمامًا داخل الحي القديم، بفناء داخلي خاص.",
    price: 6500,
    image: "https://picsum.photos/seed/athar-room-house/1600/1100",
  },
];

export const storyBeats = [
  {
    id: "discovery",
    title: "الاكتشاف",
    text: "عثرنا على البيت الطيني القديم بين أزقة الدرعية، منسيًا لكن قائمًا، تحمل جدرانه ذاكرة قرن كامل.",
  },
  {
    id: "restoration",
    title: "الترميم",
    text: "أعدنا بناءه حجرًا حجرًا بأيدي حرفيين محليين، باستخدام تقنيات البناء النجدية التقليدية ذاتها.",
  },
  {
    id: "opening",
    title: "الافتتاح",
    text: "فتحنا أبوابه كملاذ هادئ، بعيدًا عن الضجيج، لمن يبحث عن معنى في البساطة.",
  },
  {
    id: "meaning",
    title: "المعنى",
    text: "سميناه «أثر» — لأن كل ما يستحق البقاء، لا يترك خلفه سوى أثر صادق.",
  },
];

export const navLinks = [
  { href: "#story", label: "قصتنا" },
  { href: "#gallery", label: "معرض عام" },
  { href: "#experience", label: "التجربة" },
  { href: "#rooms", label: "المساكن" },
  { href: "#location", label: "الموقع" },
  { href: "#booking", label: "الحجز" },
];
