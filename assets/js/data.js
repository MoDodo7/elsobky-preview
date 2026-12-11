/* ==========================================================================
   Soubky UI/UX — بيانات البروتوتايب
   ========================================================================== */

const STORE = {
  name: 'السبكي',
  nameFull: 'السبكي',
  tag: 'أدوات صحية وسباكة',
  since: 1985,
  phone: '012 2999 2099',
  phoneRaw: '01229992099',
  landline: '02 2574 4129',
  whatsapp: '201229992099',
  address: '43 شارع عزب — السبتية، القاهرة',
  hours: 'يومياً من 8 ص إلى 7 م — الأحد إجازة',
  facebook: 'https://www.facebook.com/elsobkyforsaintaryware',
  freeShip: 5000,
  shipCost: 60
};

const THEMES = [
  {
    id: 'mint',
    name: 'مينت',
    note: 'أخضر × برتقالي',
    logo: 'assets/logos/logo-mint.png',
    logoMod: 'mint',
    heroKicker: 'وصل حديثاً · موسم 2026',
    heroTitle: 'كل احتياجات السباكة',
    heroEm: 'في مكان واحد',
    heroText: 'من الخلاطات والشاور لحد أحواض المطابخ وقواعد الحمام… اختار من أشهر الماركات العالمية، وإحنا نوصلها لباب البيت.',
    cta1: 'تسوّق الآن',
    cta2: 'اطلب على واتساب',
    art: 'cut-shower-rail.png',
    chip1: ['ضمان أصلي 100%', 'shield'],
    chip2: ['توصيل خلال 48 ساعة', 'truck'],
    stamp: ''
  },
  {
    id: 'mono',
    name: 'مونو',
    note: 'أسود × أبيض',
    logo: 'assets/logos/logo-mono.png',
    logoMod: 'dark',
    heroKicker: 'ELSOBKY · PLUMBING & BATH',
    heroTitle: 'أدوات صحية',
    heroEm: 'بمعايير أوروبية',
    heroText: 'اختيارات مدروسة من أشهر المصانع، بأسعار تليق بالسوق المصري. جودة تشوفها في كل تفصيلة.',
    cta1: 'اكتشف المجموعة',
    cta2: 'زيارة الفرع',
    art: 'cut-vanity.png',
    chip1: ['', ''],
    chip2: ['', ''],
    stamp: ''
  },
  {
    id: 'ruby',
    name: 'ياقوت',
    note: 'فحمي × أحمر',
    logo: 'assets/logos/logo-ruby.png',
    logoMod: 'ruby',
    heroKicker: 'خبرة من 1985',
    heroTitle: 'جودة توارثناها…',
    heroEm: 'وثقة بنستحقها',
    heroText: 'أكثر من 40 سنة في تجارة الأدوات الصحية والسباكة. بنعرف الفرق بين الحاجة الأصلية والحاجة اللي بتعمل مشكلة بعد سنة.',
    cta1: 'تسوّق المنتجات',
    cta2: 'كلّمنا دلوقتي',
    art: 'cut-toilet.png',
    chip1: ['أصلية 100%', 'shield'],
    chip2: ['+40 سنة خبرة', 'check'],
    stamp: ''
  },
  {
    id: 'gold',
    name: 'ذهب',
    note: 'أسود × ذهبي',
    logo: 'assets/logos/logo-gold.png',
    logoMod: 'gold',
    heroKicker: 'مجموعة مختارة',
    heroTitle: 'الفخامة تبدأ',
    heroEm: 'من التفاصيل',
    heroText: 'تشكيلة فاخرة من الخلاطات والأحواض بتشطيبات الذهب والروز جولد، لمشاريع تستحق أن تُرى.',
    cta1: 'شوف التشكيلة',
    cta2: 'اطلب كتالوج',
    art: 'cut-shattaf.png',
    chip1: ['', ''],
    chip2: ['', ''],
    stamp: 'منذ 1985'
  },
  {
    id: 'orange',
    name: 'برتقال',
    note: 'أوف وايت × برتقالي',
    logo: 'assets/logos/logo-orange.png',
    logoMod: 'orange',
    heroKicker: 'كل حاجة لبيتك',
    heroTitle: 'من التأسيس للتشطيب…',
    heroEm: 'إحنا معاك',
    heroText: 'مواسير وقطع تأسيس، خلاطات، أحواض وإكسسوارات. هات المقاس وإحنا نبعتلك اللي محتاجه — بأسعار الجملة.',
    cta1: 'ابدأ التسوّق',
    cta2: 'قائمة الأسعار',
    art: 'cut-sink-hans.png',
    chip1: ['أسعار جملة', 'cash'],
    chip2: ['قطع أصلية', 'box'],
    stamp: 'SINCE 1985'
  },
  {
    id: 'sobeky',
    name: 'السبكي 1985',
    note: 'اللوجو الأصلي — مقترح',
    logo: 'assets/logos/logo-mark-main.png',
    logoMod: 'main',
    recommended: true,
    heroKicker: 'السبكي · منذ 1985',
    heroTitle: 'من السبتية…',
    heroEm: 'لكل بيت مصري',
    heroText: 'أربعين سنة بنجهّز بيوت المصريين بأصلية الأدوات ودقة الاختيار. اسم تعرفه السباكين، وثقة بيعرفها كل بيت.',
    cta1: 'اتفرج على المنتجات',
    cta2: 'تعرف على الفرع',
    art: 'cut-mixer-set.png',
    chip1: ['', ''],
    chip2: ['', ''],
    stamp: '1985'
  },
  {
    id: 'navy',
    name: 'نيلي',
    note: 'كحلي × ذهبي',
    logo: 'assets/logos/logo-navy.png',
    logoMod: 'navy',
    heroKicker: 'اختيار المهندسين',
    heroTitle: 'ثقة السباكين…',
    heroEm: 'وجودة تدوم',
    heroText: 'منتجات أصلية بضمان معتمد، وأسعار واضحة بدون مفاجآت. خدمات توريد لمشاريع التشطيب والمقاولات.',
    cta1: 'تسوّق دلوقتي',
    cta2: 'طلب عرض سعر',
    art: 'cut-bidet.png',
    chip1: ['ضمان معتمد', 'shield'],
    chip2: ['توريد مشاريع', 'box'],
    stamp: ''
  }
];

const CATEGORIES = [
  { id: 'mixers', name: 'خلاطات المياه', icon: 'faucet', count: 186 },
  { id: 'shower', name: 'شاور ودش', icon: 'shower', count: 243 },
  { id: 'sinks', name: 'أحواض المطابخ', icon: 'sink', count: 96 },
  { id: 'toilets', name: 'قواعد وأحواض الحمام', icon: 'toilet', count: 154 },
  { id: 'accessories', name: 'إكسسوارات', icon: 'accessory', count: 312 },
  { id: 'bathtubs', name: 'بانيوهات', icon: 'bathtub', count: 48 },
  { id: 'drains', name: 'صرف وبلاعات', icon: 'drain', count: 74 },
  { id: 'supplies', name: 'تأسيس وتغذية', icon: 'pipe', count: 205 },
  { id: 'parts', name: 'قطع غيار', icon: 'gear', count: 168 },
  { id: 'heaters', name: 'سخانات', icon: 'heater', count: 37 }
];

const BRANDS = ['GROHE', 'DURAVIT', 'IDEAL STANDARD', 'HANS', 'GOLDEN', 'GAWAD', 'VALTEMO', 'MOKBEL', 'KESSEL', 'B.R'];

const PRODUCTS = [
  {
    id: 'mixer-set-th',
    name: 'طقم خلاطات حمام كامل 3 قطع — دش وحوض ومطبخ',
    brand: 'TH', cat: 'mixers', price: 8450, old: 9900,
    img: 'p-mixer-set.jpg', badge: 'الأكثر مبيعاً', badgeTone: 'hot',
    rating: 4.9, reviews: 214, sku: 'SB-1001',
    colors: [{ n: 'كروم', h: '#c9d2d6' }, { n: 'ذهبي', h: '#c9a45c' }, { n: 'أسود', h: '#20201f' }],
    desc: 'طقم خلاطات مصنوع في إيطاليا من النحاس المطلي، بخلاط دش وخلاط حوض وقنطرة مطبخ. تصميم عملي يتحمّل الاستخدام اليومي مع ضمان 5 سنوات.',
    specs: [['الخامة', 'نحاس مطلي كروم'], ['عدد القطع', '3 قطع'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'إيطاليا']]
  },
  {
    id: 'shower-rail-grohe',
    name: 'طقم شاور مسطرة 3 أوضاع — GROHE',
    brand: 'GROHE', cat: 'shower', price: 4950, old: 5600,
    img: 'p-shower-rail.jpg', badge: 'جديد', badgeTone: 'new',
    rating: 4.8, reviews: 132, sku: 'SB-1002',
    colors: [{ n: 'كروم', h: '#c9d2d6' }, { n: 'روز جولد', h: '#c99a89' }],
    desc: 'مسطرة دش بثلاث أوضاع لرش المياه، بتصميم ألماني عملي وتشطيب مقاوم للترسبات. مناسبة لجميع أنواع السخانات.',
    specs: [['الأوضاع', '3 أوضاع'], ['الطول', '90 سم'], ['الضمان', '3 سنوات'], ['بلد الصنع', 'ألمانيا']]
  },
  {
    id: 'shower-panel-white',
    name: 'شاور بانل أبيض بالخلاط — 4×1',
    brand: 'HANS', cat: 'shower', price: 12900, old: 14500,
    img: 'p-shower-panel.jpg', badge: 'خصم 15%', badgeTone: 'sale',
    rating: 4.7, reviews: 88, sku: 'SB-1003',
    colors: [{ n: 'أبيض', h: '#f1f1ef' }, { n: 'أسود', h: '#20201f' }],
    desc: 'شاور بانل متكامل بأربع وظائف: دش مطري، سماعة يد، شطاف، ومخرج سفلي. تصميم أبيض عصري يناسب الحمامات الصغيرة.',
    specs: [['الوظائف', '4×1'], ['المقاس', '120×20 سم'], ['الضمان', 'سنتان'], ['بلد الصنع', 'تركيا']]
  },
  {
    id: 'concealed-valtemo',
    name: 'طقم شاور دفن 3 مخارج — VALTEMO',
    brand: 'VALTEMO', cat: 'shower', price: 9750, old: 11200,
    img: 'p-concealed.jpg', badge: 'الأكثر طلباً', badgeTone: 'hot',
    rating: 4.8, reviews: 76, sku: 'SB-1004',
    colors: [{ n: 'كروم', h: '#c9d2d6' }, { n: 'أسود مطفي', h: '#26262a' }],
    desc: 'نظام شاور دفن كامل بثلاثة مخارج وتحكم مستقل، مصنوع في تركيا من النحاس. الحل الأنسب للحمامات المودرن والمشاريع.',
    specs: [['المخارج', '3 مخارج'], ['الخامة', 'نحاس'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'تركيا']]
  },
  {
    id: 'sink-golden',
    name: 'حوض مطبخ هاند ميد ذهبي 80×45',
    brand: 'GOLDEN', cat: 'sinks', price: 6350, old: 7200,
    img: 'p-sink-gold.jpg', badge: 'هاند ميد', badgeTone: 'new',
    rating: 4.9, reviews: 141, sku: 'SB-1005',
    colors: [{ n: 'ذهبي', h: '#c9a45c' }, { n: 'ستانلس', h: '#b9c0c4' }],
    desc: 'حوض مطبخ هاند ميد بسُمك 1.2 مم، مقاوم للخدوش والصدمات. متوفر بفتحة للخلاط أو بدون حسب طلبك.',
    specs: [['المقاس', '80×45 سم'], ['السُمك', '1.2 مم'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'مصر']]
  },
  {
    id: 'sink-hans',
    name: 'حوض مطبخ ستانلس ستيل — HANS NISD870',
    brand: 'HANS', cat: 'sinks', price: 5200, old: 0,
    img: 'p-sink-hans.jpg', badge: '', badgeTone: '',
    rating: 4.6, reviews: 57, sku: 'SB-1006',
    colors: [{ n: 'ستانلس', h: '#b9c0c4' }],
    desc: 'حوض ستانلس ستيل عميق بتصميم كلاسيكي، مثالي للاستخدام اليومي وسهل التنظيف.',
    specs: [['المقاس', '87×50 سم'], ['الخامة', 'ستانلس 304'], ['الضمان', '3 سنوات'], ['بلد الصنع', 'تركيا']]
  },
  {
    id: 'vanity-duravit',
    name: 'وحدة حمام معلقة 60 سم بالحوض — DURAVIT',
    brand: 'DURAVIT', cat: 'toilets', price: 11900, old: 13500,
    img: 'p-vanity.jpg', badge: 'خصم 12%', badgeTone: 'sale',
    rating: 4.8, reviews: 64, sku: 'SB-1007',
    colors: [{ n: 'خشبي فاتح', h: '#c9a97e' }, { n: 'أبيض', h: '#f1f1ef' }],
    desc: 'وحدة حمام معلقة بدرجين سوفت كلوز وحوض ديورافيت أصلي، بتشطيب خشبي مقاوم للرطوبة.',
    specs: [['المقاس', '60×46 سم'], ['الأدراج', '2 سوفت كلوز'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'ألمانيا']]
  },
  {
    id: 'basin-duravit',
    name: 'حوض فوق الرخام 40 سم — DURAVIT D-NEO',
    brand: 'DURAVIT', cat: 'toilets', price: 3850, old: 0,
    img: 'p-basin.jpg', badge: '', badgeTone: '',
    rating: 4.7, reviews: 39, sku: 'SB-1008',
    colors: [{ n: 'أبيض', h: '#f1f1ef' }],
    desc: 'حوض حمام فوق الرخام بتصميم دائري ناعم وخزف عالي الجودة، سهل التنظيف وخفيف على العين.',
    specs: [['المقاس', '40 سم'], ['الخامة', 'خزف'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'ألمانيا']]
  },
  {
    id: 'toilet-ideal',
    name: 'قاعدة حمام معلقة Connect — IDEAL STANDARD',
    brand: 'IDEAL STANDARD', cat: 'toilets', price: 7650, old: 8400,
    img: 'p-toilet.jpg', badge: 'الأكثر مبيعاً', badgeTone: 'hot',
    rating: 4.9, reviews: 178, sku: 'SB-1009',
    colors: [{ n: 'أبيض', h: '#f1f1ef' }],
    desc: 'قاعدة معلقة بتصميم بسيط وعملي من إيديال ستاندرد، بتقنية توفير المياه وسطح مقاوم للبكتيريا.',
    specs: [['النوع', 'معلقة'], ['الاستهلاك', '4.5 لتر'], ['الضمان', '10 سنوات'], ['بلد الصنع', 'مصر']]
  },
  {
    id: 'bathtub-ideal',
    name: 'بانيو سيملس 170×75 — IDEAL STANDARD',
    brand: 'IDEAL STANDARD', cat: 'bathtubs', price: 18900, old: 21500,
    img: 'p-bathtub.jpg', badge: 'خصم 12%', badgeTone: 'sale',
    rating: 4.8, reviews: 42, sku: 'SB-1010',
    colors: [{ n: 'أبيض', h: '#f1f1ef' }],
    desc: 'بانيو سيملس قطعة واحدة بتصميم منحني مريح، من الأكريليك المقوى المقاوم للاصفرار.',
    specs: [['المقاس', '170×75 سم'], ['الخامة', 'أكريليك مقوى'], ['الضمان', '10 سنوات'], ['بلد الصنع', 'مصر']]
  },
  {
    id: 'accessory-prisma',
    name: 'طقم إكسسوار حمام 6 قطع أسود مطفي',
    brand: 'PRISMA', cat: 'accessories', price: 1950, old: 2400,
    img: 'p-acc-black.jpg', badge: 'عرض', badgeTone: 'sale',
    rating: 4.6, reviews: 96, sku: 'SB-1011',
    colors: [{ n: 'أسود', h: '#26262a' }, { n: 'كروم', h: '#c9d2d6' }, { n: 'ذهبي', h: '#c9a45c' }],
    desc: 'طقم إكسسوار حمام 6 قطع بتشطيب أسود مطفي: فوطة، وراقة، صبانة، كوب أسنان، فرشاة، وحامل.',
    specs: [['عدد القطع', '6 قطع'], ['الخامة', 'ستانلس مطلي'], ['الضمان', 'سنتان'], ['بلد الصنع', 'تركيا']]
  },
  {
    id: 'shattaf-grohe',
    name: 'شطاف ذهبي وردي بالخرطوم — GROHE',
    brand: 'GROHE', cat: 'accessories', price: 2450, old: 0,
    img: 'p-shattaf.jpg', badge: 'جديد', badgeTone: 'new',
    rating: 4.7, reviews: 51, sku: 'SB-1012',
    colors: [{ n: 'روز جولد', h: '#c99a89' }, { n: 'ذهبي', h: '#c9a45c' }],
    desc: 'شطاف بحامل وخرطوم 1.2 متر بتشطيب روز جولد، من جروهي الأصلي بضمان 5 سنوات.',
    specs: [['الطول', '1.2 متر'], ['الخامة', 'نحاس مطلي'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'ألمانيا']]
  },
  {
    id: 'bidet-gawad',
    name: 'بيديه نحاس روز جولد — GAWAD',
    brand: 'GAWAD', cat: 'mixers', price: 2150, old: 0,
    img: 'p-bidet.jpg', badge: '', badgeTone: '',
    rating: 4.5, reviews: 28, sku: 'SB-1013',
    colors: [{ n: 'روز جولد', h: '#c99a89' }],
    desc: 'بيديه نحاس بتشطيب روز جولد من جواد، تصميم كلاسيكي أنيق وتصنيع مصري متين.',
    specs: [['الخامة', 'نحاس'], ['الضمان', '3 سنوات'], ['بلد الصنع', 'مصر']]
  },
  {
    id: 'mosque-gold',
    name: 'خلاط وضوء مسجد ذهبي — GOLD',
    brand: 'GOLD', cat: 'mixers', price: 3250, old: 0,
    img: 'p-mosque.jpg', badge: '', badgeTone: '',
    rating: 4.8, reviews: 33, sku: 'SB-1014',
    colors: [{ n: 'ذهبي', h: '#c9a45c' }],
    desc: 'خلاط وضوء مصمم للمساجد بتشطيب ذهبي مقاوم للصدأ، بتدفق مياه منظم واقتصادي.',
    specs: [['الاستخدام', 'مساجد'], ['الخامة', 'نحاس مطلي'], ['الضمان', '3 سنوات'], ['بلد الصنع', 'مصر']]
  },
  {
    id: 'shower-jet',
    name: 'شاور جيت سبارين مربع — GROHE',
    brand: 'GROHE', cat: 'shower', price: 5450, old: 6200,
    img: 'p-shower-jet.jpg', badge: '', badgeTone: '',
    rating: 4.9, reviews: 47, sku: 'SB-1015',
    colors: [{ n: 'كروم', h: '#c9d2d6' }],
    desc: 'شاور جيت مربع بجسم دفن ورشّ مياه مزدوج، تجربة استحمام أقرب للسبا في حمامك.',
    specs: [['المقاس', '30×30 سم'], ['النوع', 'دفن'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'ألمانيا']]
  },
  {
    id: 'valve-gold',
    name: 'محبس زاوية ذهبي 1/2 — GROHE',
    brand: 'GROHE', cat: 'parts', price: 480, old: 0,
    img: 'p-valve.jpg', badge: '', badgeTone: '',
    rating: 4.8, reviews: 112, sku: 'SB-1016',
    colors: [{ n: 'ذهبي', h: '#c9a45c' }, { n: 'كروم', h: '#c9d2d6' }],
    desc: 'محبس زاوية ذهبي بجودة جروهي الأصلية، مناسب للتغذية والشطافات وأعمال الصيانة.',
    specs: [['المقاس', '1/2 بوصة'], ['الخامة', 'نحاس'], ['الضمان', '5 سنوات'], ['بلد الصنع', 'ألمانيا']]
  }
];

const REVIEWS = [
  { name: 'م. أحمد سمير', role: 'مهندس تشطيبات', text: 'اتعاملت معاهم في 3 مشاريع تشطيب. الأسعار واضحة والمنتجات أصلية، وأهم حاجة إن المواعيد بتتسلم في وقتها.', stars: 5 },
  { name: 'عمرو حسن', role: 'سباك — السبتية', text: 'أنا سباك وبشتري من عندهم من سنين. بيعرفوا يفرقوا بين الأصلي والتقليد، وبيختاروا الحاجة اللي بتعيش.', stars: 5 },
  { name: 'منى عبد الله', role: 'عميلة', text: 'طلبت طقم خلاطات وشاور بانل، وصلوا في يومين وكل حاجة متغلفة كويس. خدمة الواتساب سريعة جداً.', stars: 5 }
];

const GOVS = ['القاهرة', 'الجيزة', 'القليوبية', 'الإسكندرية', 'الشرقية', 'الدقهلية', 'أخرى'];

const SCREENS = [
  { id: 'home', label: 'الرئيسية', route: '#/' },
  { id: 'shop', label: 'المتجر', route: '#/shop' },
  { id: 'product', label: 'صفحة منتج', route: '#/product/mixer-set-th' },
  { id: 'cart', label: 'السلة والدفع', route: '#/cart' },
  { id: 'track', label: 'تتبع الطلب', route: '#/track' }
];

/* أيقونات الأقسام — SVG مبسط */
const CAT_ICONS = {
  faucet: '<path d="M5 20h8M9 20v-5h5a3 3 0 0 0 3-3V9M17 9V7h3v2h-3ZM6 15V9a3 3 0 0 1 3-3h2"/><path d="M5 15h2M9 6h2"/>',
  shower: '<path d="M10 4v6a4 4 0 0 1-4 4H4"/><path d="M4 14h2l1.5 3h-5L4 14Z"/><path d="M12 5h8M12 8h6M12 11h8"/>',
  sink: '<path d="M3 11h18v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5Z"/><path d="M7 11V7a2 2 0 0 1 2-2h1M12 11V7M12 6.5a1.5 1.5 0 1 1 3 0V8"/>',
  toilet: '<path d="M6 4h9v5H6z"/><path d="M6 9h9l-1 4H7L6 9Z"/><path d="M6 13h9v3a5 5 0 0 1-5 5H8a2 2 0 0 1-2-2v-6Z"/>',
  accessory: '<path d="M4 5h16v4H4z"/><path d="M6 9v9a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9M10 13v4M14 13v4"/>',
  bathtub: '<path d="M3 11h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3Z"/><path d="M6 11V6a2 2 0 0 1 4 0v1"/><path d="M7 21l1-3M17 21l-1-3"/>',
  drain: '<circle cx="12" cy="12" r="7"/><path d="M12 5v3M12 16v3M5 12h3M16 12h3M7.5 7.5l2 2M14.5 14.5l2 2M16.5 7.5l-2 2M9.5 14.5l-2 2"/>',
  pipe: '<path d="M4 8h10a4 4 0 0 1 4 4v8"/><path d="M2 6h4v4H2zM16 18h4v4h-4z"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2"/>',
  heater: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M9 8h6M9 12h6M9 16h3"/>'
};

function egp(n) {
  return n.toLocaleString('en-US');
}
function findProduct(id) {
  return PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
}
function themeById(id) {
  return THEMES.find(t => t.id === id) || THEMES[5];
}
function catName(id) {
  return (CATEGORIES.find(c => c.id === id) || {}).name || 'كل الأقسام';
}
