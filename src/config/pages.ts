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
    heroImage: "/images/services/plastic-mold-main.webp",
    cardImage: "/images/home/plastic-mold-home.webp",
    related: ["conformalCooling", "metal3d", "capabilities", "quality"],
    isService: true,
  },
  conformalCooling: {
    key: "conformalCooling",
    path: "/conformal-cooling-mold",
    heroImage: "/images/services/conformal-cooling-main.webp",
    cardImage: "/images/home/conformal-cooling-home.webp",
    related: ["plasticMold", "metal3d", "quality", "capabilities"],
    isService: true,
  },
  metalMold: {
    key: "metalMold",
    path: "/metal-mold",
    heroImage: "/images/services/metal-mold-main.webp",
    cardImage: "/images/home/metal-mold-home.webp",
    related: ["cnc", "capabilities", "quality"],
    isService: true,
  },
  cnc: {
    key: "cnc",
    path: "/cnc-machining",
    heroImage: "/images/services/cnc-machining-main.webp",
    cardImage: "/images/home/cnc-machining-home.webp",
    related: ["metal3d", "metalMold", "quality", "capabilities"],
    isService: true,
  },
  metal3d: {
    key: "metal3d",
    path: "/metal-3d-printing",
    heroImage: "/images/services/metal-3d-printing-main.webp",
    cardImage: "/images/home/metal-3d-printing-home.webp",
    related: ["conformalCooling", "cnc", "quality", "capabilities"],
    isService: true,
  },
  capabilities: {
    key: "capabilities",
    path: "/capabilities",
    heroImage: "/images/services/production-main.webp",
    cardImage: "/images/home/production-home.webp",
    related: ["plasticMold", "metalMold", "cnc", "metal3d"],
    isService: false,
  },
  quality: {
    key: "quality",
    path: "/quality",
    heroImage: "/images/services/quality-control-main.webp",
    cardImage: "/images/home/quality-control-home.webp",
    related: ["capabilities", "plasticMold", "metalMold"],
    isService: false,
  },
  about: {
    key: "about",
    path: "/about",
    heroImage: "/images/factory/factory.webp",
    cardImage: "/images/factory/factory.webp",
    related: ["capabilities", "quality"],
    isService: false,
  },
};

export const pageDefList = Object.values(pageDefs);