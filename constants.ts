import { Product } from './types';

export const CATEGORIES: { id: 'clothes' | 'makeup' | 'perfumes'; label: string }[] = [
  { id: 'clothes', label: 'أزياء نسائية' },
  { id: 'makeup', label: 'مستحضرات تجميل' },
  { id: 'perfumes', label: 'عطور فاخرة' },
];

const clothesData = [
  { 
    name: "فستان سهرة مخملي", 
    img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop", 
    price: 450, 
    desc: "فستان سهرة طويل من المخمل الفاخر بلون زمردي جذاب." 
  },
  { 
    name: "بلوزة حريرية بيضاء", 
    img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop", 
    price: 180, 
    desc: "بلوزة ناعمة من الحرير الطبيعي تناسب الإطلالات الرسمية." 
  },
  { 
    name: "فستان صيفي مزهر", 
    img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop", 
    price: 220, 
    desc: "فستان خفيف بنقوش زهور ربيعية، مثالي للأجواء الدافئة." 
  },
  { 
    name: "طقم رسمي بيج", 
    img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop", 
    price: 580, 
    desc: "بدلة نسائية عصرية باللون البيج، تمنحك الثقة في العمل." 
  },
  { 
    name: "عباية عصرية سوداء", 
    img: "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?q=80&w=800&auto=format&fit=crop", 
    price: 350, 
    desc: "عباية بتصميم مفتوح مع تطريزات ناعمة على الأكمام." 
  },
  { 
    name: "جاكيت جلد وردي", 
    img: "https://images.unsplash.com/photo-1551488852-0801751ac363?q=80&w=800&auto=format&fit=crop", 
    price: 320, 
    desc: "جاكيت جلد صناعي عالي الجودة بلون وردي، لإطلالة شبابية." 
  },
  { 
    name: "تنورة ماكسي", 
    img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop", 
    price: 190, 
    desc: "تنورة ماكسي بكسرات أنيقة، تناسب المحجبات." 
  },
  { 
    name: "فستان كلاسيكي أسود", 
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=800&auto=format&fit=crop", 
    price: 400, 
    desc: "الفستان الأسود الصغير الذي لا غنى عنه في خزانة كل امرأة." 
  }
];

const makeupData = [
  {
    name: "أحمر شفاه كلاسيكي",
    img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop",
    price: 95,
    desc: "لون أحمر غني يدوم طويلاً بلمسة مخملية."
  },
  {
    name: "لوحة ظلال العيون",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop",
    price: 150,
    desc: "مجموعة ألوان ترابية تناسب الإطلالات الصباحية والمسائية."
  },
  {
    name: "فرش مكياج احترافية",
    img: "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=800&auto=format&fit=crop",
    price: 200,
    desc: "طقم فرش ناعمة لتوزيع المكياج باحترافية."
  },
  {
    name: "كريم أساس سائل",
    img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop",
    price: 120,
    desc: "تغطية كاملة مع مظهر طبيعي ومشرق."
  },
  {
    name: "ماسكارا كثافة",
    img: "https://images.unsplash.com/photo-1560797509-f8600109ae9b?q=80&w=800&auto=format&fit=crop",
    price: 85,
    desc: "رموش طويلة وكثيفة من المسحة الأولى."
  },
  {
    name: "بودرة وجه مضغوطة",
    img: "https://images.unsplash.com/photo-1620917670397-a3313437ef1a?q=80&w=800&auto=format&fit=crop",
    price: 110,
    desc: "تثبيت للمكياج وإخفاء اللمعان طوال اليوم."
  }
];

const perfumesData = [
  {
    name: "عطر روز قولد",
    img: "https://images.unsplash.com/photo-1594035910387-fea477942698?q=80&w=800&auto=format&fit=crop",
    price: 380,
    desc: "رائحة زهرية ناعمة تعكس الأنوثة والرقي."
  },
  {
    name: "عطر ليالي الشرق",
    img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
    price: 450,
    desc: "مزيج ساحر من العود والعنبر للمناسبات الخاصة."
  },
  {
    name: "مسك الفانيليا",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
    price: 220,
    desc: "عطر دافئ وجذاب برائحة الفانيليا الطبيعية."
  },
  {
    name: "عطر الياسمين",
    img: "https://images.unsplash.com/photo-1615160844781-9f20015091c5?q=80&w=800&auto=format&fit=crop",
    price: 290,
    desc: "انتعاش زهور الياسمين البيضاء في زجاجة."
  },
  {
    name: "عطر سيكريت",
    img: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=800&auto=format&fit=crop",
    price: 520,
    desc: "عطر غامض وجذاب للمرأة العصرية."
  },
  {
    name: "عطر بلوم",
    img: "https://images.unsplash.com/photo-1595535373192-fc0437bc93fa?q=80&w=800&auto=format&fit=crop",
    price: 340,
    desc: "باقة من الزهور المتفتحة تمنحك شعوراً بالبهجة."
  }
];

// Combine all into INITIAL_PRODUCTS
export const INITIAL_PRODUCTS: Product[] = [
  ...clothesData.map((item, index) => ({
    id: `c-${index}`,
    name: item.name,
    price: item.price,
    description: item.desc,
    image: item.img,
    category: 'clothes' as const
  })),
  ...makeupData.map((item, index) => ({
    id: `m-${index}`,
    name: item.name,
    price: item.price,
    description: item.desc,
    image: item.img,
    category: 'makeup' as const
  })),
  ...perfumesData.map((item, index) => ({
    id: `p-${index}`,
    name: item.name,
    price: item.price,
    description: item.desc,
    image: item.img,
    category: 'perfumes' as const
  }))
];