import type { L } from "@/lib/l";
import type { ImageKey } from "./images";

export type Industry = { slug: string; name: L; blurb: L; image: ImageKey; groups: string[] };

export const industries: Industry[] = [
  { slug: "construction-infrastructure", image: "siteOverhead", groups: ["building-construction", "safety-fire-protection", "industrial-equipment-tools"],
    name: { en: "Construction & infrastructure", ar: "البناء والبنية التحتية" },
    blurb: { en: "Structural materials, access equipment and site safety for civil works, buildings and infrastructure programmes.", ar: "مواد إنشائية ومعدات وصول وسلامة موقع للأعمال المدنية والمباني وبرامج البنية التحتية." } },
  { slug: "residential-commercial", image: "modernHouse", groups: ["building-construction", "paints-finishes-hardware", "electrical-lighting"],
    name: { en: "Residential & commercial development", ar: "التطوير السكني والتجاري" },
    blurb: { en: "Materials and finishes for villas, apartments, offices and retail from structure through to fit-out.", ar: "مواد وتشطيبات للفلل والشقق والمكاتب والتجزئة من الهيكل حتى التجهيز." } },
  { slug: "industrial-manufacturing", image: "plantPipes", groups: ["industrial-equipment-tools", "plumbing-water", "industrial-office-general"],
    name: { en: "Industrial manufacturing", ar: "التصنيع الصناعي" },
    blurb: { en: "Pumps, motors, maintenance materials and consumables for plants and production environments.", ar: "مضخات ومحركات ومواد صيانة ومستهلكات للمصانع وبيئات الإنتاج." } },
  { slug: "engineering-contracting", image: "blueprints", groups: ["building-construction", "electrical-lighting", "hvac-mechanical"],
    name: { en: "Engineering & contracting", ar: "الهندسة والمقاولات" },
    blurb: { en: "Specification-led supply for contractors and engineers who need the right material, in the right quantity.", ar: "توريد قائم على المواصفات للمقاولين والمهندسين الذين يحتاجون المادة الصحيحة بالكمية الصحيحة." } },
  { slug: "facility-management", image: "warehouse", groups: ["industrial-office-general", "safety-fire-protection", "plumbing-water"],
    name: { en: "Facility management", ar: "إدارة المرافق" },
    blurb: { en: "Cleaning, maintenance, safety and workwear supplies for teams that look after buildings.", ar: "مستلزمات نظافة وصيانة وسلامة وملابس عمل للفرق التي تعتني بالمباني." } },
  { slug: "electrical-mechanical", image: "electrician", groups: ["electrical-lighting", "hvac-mechanical", "plumbing-water"],
    name: { en: "Electrical & mechanical projects", ar: "المشاريع الكهربائية والميكانيكية" },
    blurb: { en: "Cable, distribution, lighting, pipe and air-conditioning materials for building-services installations.", ar: "كابلات وتوزيع وإضاءة ومواسير ومواد تكييف لتمديدات خدمات المباني." } },
];
