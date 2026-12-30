import type { Metadata } from "next";
import { company } from "@/config/company";
import { defaultLocale, localeMeta, locales, type Locale } from "@/i18n/config";

export const SITE_URL = company.siteUrl;
export const SITE_NAME = company.brand;

/** Public, locale-prefixed path. `path` always starts with "/" or is "/". */
export function localePath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/** Canonical + hreflang map for a given logical page path. */
export function alternatesFor(locale: Locale, path: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[localeMeta[l].hreflang] = absoluteUrl(localePath(l, path));
  }
  languages["x-default"] = absoluteUrl(localePath(defaultLocale, path));
  return {
    canonical: absoluteUrl(localePath(locale, path)),
    languages,
  };
}

type MetaInput = {
  locale: Locale;
  /** Logical page path without locale prefix, e.g. "/plastic-mold". */
  path: string;
  title: string;
  description: string;
  image?: string;
  type?: "website" | "article";
};

export function pageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/home/hero-mold.webp",
  type = "website",
}: MetaInput): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  const languages = alternatesFor(locale, path);
  return {
    title,
    description,
    alternates: languages,
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeMeta[l].ogLocale),
      images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

/** Breadcrumb trail helper: [{name, path}] where path is locale-less. */
export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(locale: Locale, crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(localePath(locale, c.path)),
    })),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: company.brand,
    legalName: company.legalName,
    url: SITE_URL,
    logo: absoluteUrl(company.logoPath),
    email: company.email,
    telephone: company.whatsapp.display,
    description:
      "Precision mold and component manufacturer: plastic injection molds with conformal cooling, metal stamping dies, CNC machining and metal 3D printing for industrial OEMs.",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: company.email,
        telephone: company.whatsapp.display,
        availableLanguage: locales.map((l) => localeMeta[l].label),
      },
    ],
    knowsAbout: [
      "Precision plastic injection mold",
      "Conformal cooling mold",
      "Metal stamping die",
      "CNC machining",
      "Metal 3D printing",
    ],
    sameAs: company.social,
  };
}

export function serviceJsonLd(input: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.name,
    areaServed: ["Europe", "North America", "Global"],
    provider: {
      "@type": "Organization",
      name: company.brand,
      url: SITE_URL,
    },
    url: absoluteUrl(localePath(input.locale, input.path)),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** WebSite node (helps search engines associate the 11 language trees with one site). */
export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: company.brand,
    url: SITE_URL,
    inLanguage: localeMeta[locale].htmlLang,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function imageObjectJsonLd(input: { url: string; caption: string }) {
  return {
    "@type": "ImageObject",
    url: absoluteUrl(input.url),
    caption: input.caption,
  };
}