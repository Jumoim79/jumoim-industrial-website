import type { PageKey } from "@/lib/i18n";

export type CaseDivision =
  | "plasticMold"
  | "conformalCooling"
  | "metalMold"
  | "cnc"
  | "metal3d"
  | "integrated";

export type CaseRegistryItem = {
  slug: string;
  division: CaseDivision;
  cover: string;
  gallery: string[];
  related: PageKey[];
  featured: boolean;
  order: number;
};

export const caseRegistry: CaseRegistryItem[] = [
  {
    slug: "conformal-cooling-insert",
    division: "conformalCooling",
    cover: "/images/cases/automotive_conformal_cooling_mold_case_study/hero.webp?v=6",
    gallery: [
      "/images/cases/automotive_conformal_cooling_mold_case_study/engineering.webp?v=6",
      "/images/cases/automotive_conformal_cooling_mold_case_study/process.webp?v=6",
      "/images/cases/automotive_conformal_cooling_mold_case_study/result.webp?v=6",
      "/images/cases/automotive_conformal_cooling_mold_case_study/challenge.webp?v=6",
    ],
    related: ["conformalCooling", "plasticMold"],
    featured: true,
    order: 1,
  },
  {
    slug: "multi-cavity-injection-mold",
    division: "plasticMold",
    cover: "/images/cases/case-01-cover.webp?v=6",
    gallery: [],
    related: ["plasticMold", "quality"],
    featured: true,
    order: 2,
  },
  {
    slug: "progressive-stamping-die",
    division: "metalMold",
    cover: "/images/cases/case-02-cover.webp?v=6",
    gallery: [],
    related: ["metalMold", "cnc"],
    featured: true,
    order: 3,
  },
  {
    slug: "five-axis-cnc-housing",
    division: "cnc",
    cover: "/images/cases/case-03-cover.webp?v=6",
    gallery: [],
    related: ["cnc", "quality"],
    featured: false,
    order: 4,
  },
  {
    slug: "metal-printed-insert",
    division: "metal3d",
    cover: "/images/ai/case001_technical.webp?v=6",
    gallery: ["/images/ai/case001_detail.webp?v=6", "/images/ai/case001_engineering.webp?v=6"],
    related: ["metal3d", "conformalCooling"],
    featured: false,
    order: 5,
  },
  {
    slug: "integrated-tooling-program",
    division: "integrated",
    cover: "/images/services/production-main.webp?v=6",
    gallery: ["/images/factory/factory.webp?v=6"],
    related: ["capabilities", "plasticMold", "metalMold"],
    featured: false,
    order: 6,
  },
];

export const featuredCases = caseRegistry
  .filter((item) => item.featured)
  .sort((a, b) => a.order - b.order);

export function getCase(slug: string): CaseRegistryItem | undefined {
  return caseRegistry.find((item) => item.slug === slug);
}

export function casesForPage(key: PageKey) {
  return caseRegistry
    .filter((item) => item.related.includes(key))
    .sort((a, b) => a.order - b.order);
}