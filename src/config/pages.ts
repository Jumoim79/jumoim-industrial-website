import type { PageKey } from "@/lib/i18n";

export type PageDef = {
  key: PageKey;
  path: string;
  heroImage: string;
  cardImage: string;
  /** Related division pages, localised by the dictionary. */
  related: PageKey[];
  isService: boolean;
};

export const pageDefs: Record<PageKey, PageDef> = {
  plasticMold: {
    key: "plasticMold",
    path: "/plastic-mold",
    heroImage: "/images/services/plastic-mold-main.webp?v=10",
    cardImage: "/images/home/plastic-mold-home.webp?v=10",
    related: ["conformalCooling", "metal3d", "capabilities", "quality"],
    isService: true,
  },
  conformalCooling: {
    key: "conformalCooling",
    path: "/conformal-cooling-mold",
    heroImage: "/images/services/conformal-cooling-main.webp?v=10",
    cardImage: "/images/home/conformal-cooling-home.webp?v=10",
    related: ["plasticMold", "metal3d", "quality", "capabilities"],
    isService: true,
  },
  metalMold: {
    key: "metalMold",
    path: "/metal-mold",
    heroImage: "/images/services/metal-mold-main.webp?v=10",
    cardImage: "/images/home/metal-mold-home.webp?v=10",
    related: ["cnc", "capabilities", "quality"],
    isService: true,
  },
  cnc: {
    key: "cnc",
    path: "/cnc-machining",
    heroImage: "/images/services/cnc-machining-main.webp?v=10",
    cardImage: "/images/home/cnc-machining-home.webp?v=10",
    related: ["metal3d", "metalMold", "quality", "capabilities"],
    isService: true,
  },
  metal3d: {
    key: "metal3d",
    path: "/metal-3d-printing",
    heroImage: "/images/services/metal-3d-printing-main.webp?v=10",
    cardImage: "/images/home/metal-3d-printing-home.webp?v=10",
    related: ["conformalCooling", "cnc", "quality", "capabilities"],
    isService: true,
  },
  capabilities: {
    key: "capabilities",
    path: "/capabilities",
    heroImage: "/images/services/production-main.webp?v=10",
    cardImage: "/images/home/production-home.webp?v=10",
    related: ["plasticMold", "metalMold", "cnc", "metal3d"],
    isService: false,
  },
  quality: {
    key: "quality",
    path: "/quality",
    heroImage: "/images/services/quality-control-main.webp?v=10",
    cardImage: "/images/home/quality-control-home.webp?v=10",
    related: ["capabilities", "plasticMold", "metalMold"],
    isService: false,
  },
  about: {
    key: "about",
    path: "/about",
    heroImage: "/images/factory/factory.webp?v=10",
    cardImage: "/images/factory/factory.webp?v=10",
    related: ["capabilities", "quality"],
    isService: false,
  },
};

export const pageDefList = Object.values(pageDefs);