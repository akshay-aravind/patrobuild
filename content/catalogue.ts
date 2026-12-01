import type { L } from "@/lib/l";
import type { ImageKey } from "./images";

export type Pattern =
  | "stipple" | "hatch" | "grain" | "waves" | "grid" | "planks" | "mullion" | "pipes" | "fitting" | "gear"
  | "cable" | "dots" | "radial" | "bands" | "hex" | "arc" | "scaffold" | "hardhat" | "chevron" | "stitch"
  | "vent" | "bubbles" | "ruled" | "box" | "cross";

export type Category = { slug: string; name: L; desc: L; pattern: Pattern };
export type Group = { slug: string; letter: string; name: L; tag: L; blurb: L; image: ImageKey; categories: Category[] };

const c = (slug: string, en: string, ar: string, dEn: string, dAr: string, pattern: Pattern): Category => ({
  slug, name: { en, ar }, desc: { en: dEn, ar: dAr }, pattern,
});

export const groups: Group[] = [
  {
    slug: "building-construction", letter: "A", image: "towerCranes",
    name: { en: "Building & Construction Materials", ar: "مواد البناء والإنشاء" },
    tag: { en: "Structure · Envelope · Surfaces", ar: "الهيكل · الغلاف · الأسطح" },
    blurb: { en: "The materials a structure is made from, closed in with and finished by: from the first pour to the final surface.", ar: "المواد التي يُبنى بها الهيكل ويُغلق ويُنجز: من الصبّة الأولى إلى السطح النهائي." },
    categories: [
      c("cement-sand-aggregates", "Cement, sand and aggregates", "الأسمنت والرمل والركام", "The base materials for concrete, screeds, blockwork and groundwork.", "المواد الأساسية للخرسانة والمدات والبلوك وأعمال الأساسات.", "stipple"),
      c("steel-bars-structural-steel", "Steel bars and structural steel", "حديد التسليح والصلب الإنشائي", "Reinforcement bars and structural sections for concrete and steel-framed construction.", "حديد التسليح والمقاطع الإنشائية للخرسانة والهياكل الفولاذية.", "hatch"),
      c("plywood-mdf-gypsum", "Plywood, MDF and gypsum boards", "الخشب الرقائقي وإم دي إف وألواح الجبس", "Sheet materials for formwork, partitions, ceilings, joinery and interior fit-out.", "ألواح للقوالب والقواطع والأسقف والنجارة وأعمال التشطيب الداخلي.", "grain"),
      c("waterproofing-insulation", "Waterproofing and insulation materials", "مواد العزل المائي والحراري", "Membranes, coatings and insulation for roofs, basements, wet areas and thermal control.", "أغشية وطلاءات وعزل للأسطح والأقبية والمناطق الرطبة والتحكم الحراري.", "waves"),
      c("tiles-marble-granite", "Tiles, marble and granite", "البلاط والرخام والجرانيت", "Ceramic, porcelain and natural stone for floors, walls, facades and wet areas.", "سيراميك وبورسلين وأحجار طبيعية للأرضيات والجدران والواجهات.", "grid"),
      c("ceiling-flooring", "Ceiling and flooring materials", "مواد الأسقف والأرضيات", "Ceiling systems and floor finishes for commercial, residential and industrial interiors.", "أنظمة أسقف وتشطيبات أرضيات للمساحات التجارية والسكنية والصناعية.", "planks"),
      c("aluminium-glass", "Aluminium and glass accessories", "إكسسوارات الألمنيوم والزجاج", "Profiles, fittings and accessories for glazing, partitions, windows and facades.", "قطاعات وإكسسوارات للزجاج والقواطع والنوافذ والواجهات.", "mullion"),
    ],
  },
  {
    slug: "plumbing-water", letter: "B", image: "tap",
    name: { en: "Plumbing & Water Systems", ar: "السباكة وأنظمة المياه" },
    tag: { en: "Pipe · Fittings · Pumping", ar: "المواسير · الوصلات · الضخ" },
    blurb: { en: "Pipe, fittings and pumping equipment for water supply, drainage and building services.", ar: "مواسير ووصلات ومعدات ضخ لإمداد المياه والصرف وخدمات المباني." },
    categories: [
      c("pipes", "PVC, PPR, UPVC and GI pipes", "مواسير PVC وPPR وUPVC وGI", "Pipe in plastic and galvanised steel for pressure, drainage and distribution systems.", "مواسير من البلاستيك والحديد المجلفن لأنظمة الضغط والصرف والتوزيع.", "pipes"),
      c("plumbing-materials", "Plumbing materials and accessories", "مواد السباكة وملحقاتها", "Valves, fittings, connectors and sanitary accessories for installation and repair.", "صمامات ووصلات وملحقات صحية للتركيب والإصلاح.", "fitting"),
      c("pumps-motors", "Pumps and motors", "المضخات والمحركات", "Pumps and electric motors for water transfer, boosting and general building services.", "مضخات ومحركات كهربائية لنقل المياه ورفع الضغط وخدمات المباني.", "vent"),
    ],
  },
  {
    slug: "electrical-lighting", letter: "C", image: "electrician",
    name: { en: "Electrical & Lighting", ar: "الكهرباء والإضاءة" },
    tag: { en: "Power · Distribution · Light", ar: "الطاقة · التوزيع · الإضاءة" },
    blurb: { en: "Cable, protection and lighting for electrical installations in buildings and facilities.", ar: "كابلات ومعدات حماية وإضاءة للتمديدات الكهربائية في المباني والمنشآت." },
    categories: [
      c("electrical-cables", "Electrical cables, wires and accessories", "الكابلات والأسلاك الكهربائية وملحقاتها", "Power and control cable, wire and the accessories used to route, join and terminate them.", "كابلات وأسلاك للقدرة والتحكم وملحقات التمرير والتوصيل والإنهاء.", "cable"),
      c("switches-sockets-boards", "Switches, sockets and distribution boards", "المفاتيح والمقابس ولوحات التوزيع", "Wiring accessories and distribution boards for safe, organised electrical distribution.", "إكسسوارات تمديد ولوحات توزيع لتوزيع كهربائي آمن ومنظم.", "dots"),
      c("led-lighting", "LED lights and lighting fixtures", "إضاءة LED وتجهيزاتها", "Energy-efficient lamps and fixtures for interiors, exteriors and industrial spaces.", "مصابيح وتجهيزات موفرة للطاقة للمساحات الداخلية والخارجية والصناعية.", "radial"),
    ],
  },
  {
    slug: "paints-finishes-hardware", letter: "D", image: "modernHouse",
    name: { en: "Paints, Finishes & Hardware", ar: "الدهانات والتشطيبات والإكسسوارات" },
    tag: { en: "Coatings · Fixings · Ironmongery", ar: "الطلاءات · المثبتات · الإكسسوارات" },
    blurb: { en: "Coatings, bonding materials, doors and fixings that complete and hold a building together.", ar: "طلاءات ومواد لصق وأبواب ومثبتات تُكمل المبنى وتجمع أجزاءه." },
    categories: [
      c("paints-adhesives-sealants", "Paints, adhesives and sealants", "الدهانات واللواصق ومواد الإحكام", "Interior and exterior paints, bonding adhesives and sealants for building finishes.", "دهانات داخلية وخارجية ولواصق ومواد إحكام لتشطيبات المباني.", "bands"),
      c("doors-locks-hardware", "Doors, locks and hardware", "الأبواب والأقفال والإكسسوارات", "Doors, locks, hinges and ironmongery for residential, commercial and industrial use.", "أبواب وأقفال ومفصلات وإكسسوارات للاستخدام السكني والتجاري والصناعي.", "planks"),
      c("fasteners", "Nuts, bolts, screws and fasteners", "البراغي والصواميل والمثبتات", "Fixings in a range of sizes and materials for construction, fabrication and maintenance.", "مثبتات بمقاسات وخامات متنوعة للبناء والتصنيع والصيانة.", "hex"),
    ],
  },
  {
    slug: "industrial-equipment-tools", letter: "E", image: "welding",
    name: { en: "Industrial Equipment & Tools", ar: "المعدات والأدوات الصناعية" },
    tag: { en: "Tools · Access · Maintenance", ar: "الأدوات · الوصول · الصيانة" },
    blurb: { en: "Tools, equipment and maintenance materials for site crews, workshops and plant teams.", ar: "أدوات ومعدات ومواد صيانة لفرق المواقع والورش وفرق المصانع." },
    categories: [
      c("power-hand-tools", "Power tools and hand tools", "العدد الكهربائية واليدوية", "Cutting, drilling, fixing and finishing tools for site and workshop.", "أدوات للقطع والثقب والتثبيت والتشطيب في الموقع والورشة.", "gear"),
      c("welding", "Welding machines and accessories", "ماكينات اللحام وملحقاتها", "Welding machines, consumables and accessories for fabrication and repair.", "ماكينات لحام ومستهلكات وملحقات للتصنيع والإصلاح.", "arc"),
      c("scaffolding-ladders", "Scaffolding and ladders", "السقالات والسلالم", "Access equipment for working safely at height on site and in maintenance.", "معدات وصول للعمل بأمان على المرتفعات في المواقع وأعمال الصيانة.", "scaffold"),
      c("pumps-motors-generators", "Pumps, motors and generators", "المضخات والمحركات والمولدات", "Industrial pumps, motors and generators for plant, site power and process duty.", "مضخات ومحركات ومولدات صناعية للمصانع وطاقة المواقع والعمليات.", "gear"),
      c("industrial-maintenance", "Industrial maintenance materials", "مواد الصيانة الصناعية", "Lubricants, seals and maintenance materials that keep plant and equipment running.", "زيوت وحشيات ومواد صيانة تُبقي المعدات والمصانع في التشغيل.", "fitting"),
    ],
  },
  {
    slug: "safety-fire-protection", letter: "F", image: "siteCrew",
    name: { en: "Safety & Fire Protection", ar: "السلامة والحماية من الحريق" },
    tag: { en: "PPE · Fire · Workwear", ar: "الوقاية · الحريق · ملابس العمل" },
    blurb: { en: "Protective equipment, fire safety products and workwear for people on site and in facilities.", ar: "معدات وقاية ومنتجات سلامة من الحريق وملابس عمل للعاملين في المواقع والمنشآت." },
    categories: [
      c("ppe", "Safety equipment and PPE", "معدات السلامة والوقاية الشخصية", "Head, eye, hand, foot and respiratory protection for site and industrial work.", "وقاية للرأس والعين واليد والقدم والتنفس للأعمال الموقعية والصناعية.", "hardhat"),
      c("fire-safety", "Firefighting and fire safety equipment", "معدات مكافحة الحريق والسلامة", "Extinguishers, hose equipment and fire safety products for buildings and sites.", "طفايات ومعدات خراطيم ومنتجات سلامة من الحريق للمباني والمواقع.", "chevron"),
      c("workwear", "Workwear and uniforms", "ملابس العمل والزي الموحد", "Durable work clothing and uniforms for contractors, facilities and industrial teams.", "ملابس عمل متينة وأزياء موحدة للمقاولين والمنشآت والفرق الصناعية.", "stitch"),
    ],
  },
  {
    slug: "hvac-mechanical", letter: "G", image: "plantPipes",
    name: { en: "HVAC & Mechanical", ar: "التكييف والميكانيكا" },
    tag: { en: "Air · Cooling · Ventilation", ar: "الهواء · التبريد · التهوية" },
    blurb: { en: "Air conditioning and ventilation materials for comfortable, serviced buildings.", ar: "مواد التكييف والتهوية لمبانٍ مريحة ومخدومة جيدًا." },
    categories: [
      c("hvac", "HVAC and air conditioning materials", "مواد التكييف والتهوية", "Ducting, insulation, fittings and installation materials for air conditioning systems.", "مجاري هواء وعزل ووصلات ومواد تركيب لأنظمة التكييف.", "vent"),
    ],
  },
  {
    slug: "industrial-office-general", letter: "H", image: "warehouse",
    name: { en: "Industrial, Office & General Supplies", ar: "المستلزمات الصناعية والمكتبية والعامة" },
    tag: { en: "Consumables · Packaging · Office", ar: "المستهلكات · التغليف · المكاتب" },
    blurb: { en: "The consumables and everyday supplies that keep sites, facilities and offices running.", ar: "المستهلكات والمستلزمات اليومية التي تُبقي المواقع والمنشآت والمكاتب تعمل." },
    categories: [
      c("cleaning-janitorial", "Cleaning chemicals and janitorial supplies", "مواد التنظيف ومستلزمات النظافة", "Cleaning chemicals, tools and janitorial consumables for facilities of every size.", "مواد تنظيف وأدوات ومستهلكات نظافة للمنشآت بمختلف أحجامها.", "bubbles"),
      c("office-stationery", "Office stationery and consumables", "القرطاسية والمستلزمات المكتبية", "Stationery, paper and office consumables for site cabins and head offices.", "قرطاسية وورق ومستهلكات مكتبية لمكاتب المواقع والمقرات.", "ruled"),
      c("signage-printing", "Signboards and printing materials", "اللوحات ومواد الطباعة", "Signboards, signage and printing materials for projects, sites and businesses.", "لوحات ولافتات ومواد طباعة للمشاريع والمواقع والأعمال.", "cross"),
      c("cartons-packaging", "Corrugated cartons and packaging materials", "الكرتون المضلع ومواد التغليف", "Corrugated cartons and packaging materials for storage, shipping and handling.", "كراتين مضلعة ومواد تغليف للتخزين والشحن والمناولة.", "box"),
      c("general-consumables", "General industrial and construction consumables", "المستهلكات الصناعية والإنشائية العامة", "Everyday industrial and construction consumables, available alongside larger orders.", "مستهلكات صناعية وإنشائية يومية متوفرة مع الطلبات الأكبر.", "dots"),
    ],
  },
];

export const getGroup = (slug: string) => groups.find((g) => g.slug === slug);
export const getCategory = (g: Group, slug: string) => g.categories.find((x) => x.slug === slug);
export const allCategories = groups.flatMap((g) => g.categories.map((cat) => ({ group: g, category: cat })));
export const categoryCount = allCategories.length;

/** Short labels for compact navigation (hero index strip). */
export const groupShort: Record<string, L> = {
  "building-construction": { en: "Building", ar: "البناء" },
  "plumbing-water": { en: "Plumbing", ar: "السباكة" },
  "electrical-lighting": { en: "Electrical", ar: "الكهرباء" },
  "paints-finishes-hardware": { en: "Finishes", ar: "التشطيبات" },
  "industrial-equipment-tools": { en: "Equipment", ar: "المعدات" },
  "safety-fire-protection": { en: "Safety", ar: "السلامة" },
  "hvac-mechanical": { en: "HVAC", ar: "التكييف" },
  "industrial-office-general": { en: "General", ar: "عام" },
};
