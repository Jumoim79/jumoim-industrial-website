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
    slug: "printed-conformal-cooling-insert",
    division: "conformalCooling",
    cover: "/images/cases/printed-conformal-cooling-insert.webp?v=11",
    gallery: [],
    related: ["conformalCooling", "metal3d"],
    featured: true,
    order: 1,
  },
  {
    slug: "aluminium-3d-printed-bracket",
    division: "metal3d",
    cover: "/images/cases/aluminium-3d-printed-bracket.webp?v=11",
    gallery: [],
    related: ["metal3d", "cnc"],
    featured: true,
    order: 2,
  },
  {
    slug: "cnc-machined-aluminium-housing",
    division: "cnc",
    cover: "/images/cases/cnc-machined-aluminium-housing.webp?v=11",
    gallery: [],
    related: ["cnc", "quality"],
    featured: true,
    order: 3,
  },
  {
    slug: "stamping-die-set",
    division: "metalMold",
    cover: "/images/cases/stamping-die-set.webp?v=11",
    gallery: [],
    related: ["metalMold", "quality"],
    featured: false,
    order: 4,
  },
  {
    slug: "mold-core-cnc-machining",
    division: "plasticMold",
    cover: "/images/cases/mold-core-cnc-machining.webp?v=11",
    gallery: [],
    related: ["plasticMold", "cnc"],
    featured: false,
    order: 5,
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