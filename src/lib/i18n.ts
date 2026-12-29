import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import en from "@/content/site/en.json";
import zh from "@/content/site/zh.json";
import de from "@/content/site/de.json";
import fr from "@/content/site/fr.json";
import ja from "@/content/site/ja.json";
import ko from "@/content/site/ko.json";
import es from "@/content/site/es.json";
import it from "@/content/site/it.json";
import nl from "@/content/site/nl.json";
import pt from "@/content/site/pt.json";
import sv from "@/content/site/sv.json";
import casesEn from "@/content/cases/en.json";
import casesZh from "@/content/cases/zh.json";
import casesDe from "@/content/cases/de.json";
import casesFr from "@/content/cases/fr.json";
import casesJa from "@/content/cases/ja.json";
import casesKo from "@/content/cases/ko.json";
import casesEs from "@/content/cases/es.json";
import casesIt from "@/content/cases/it.json";
import casesNl from "@/content/cases/nl.json";
import casesPt from "@/content/cases/pt.json";
import casesSv from "@/content/cases/sv.json";

export type SiteDictionary = typeof en;
export type CasesDictionary = typeof casesEn;

const siteRaw: Record<Locale, unknown> = { en, zh, de, fr, ja, ko, es, it, nl, pt, sv };
const casesRaw: Record<Locale, unknown> = {
  en: casesEn,
  zh: casesZh,
  de: casesDe,
  fr: casesFr,
  ja: casesJa,
  ko: casesKo,
  es: casesEs,
  it: casesIt,
  nl: casesNl,
  pt: casesPt,
  sv: casesSv,
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function deepMerge(base: unknown, override: unknown): unknown {
  if (!isObject(base) || !isObject(override)) {
    return override === undefined ? base : override;
  }
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const next = override[key];
    if (next === undefined || next === null || next === "") continue;
    out[key] = key in base ? deepMerge(base[key], next) : next;
  }
  return out;
}

export function resolveLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

const siteCache = new Map<Locale, SiteDictionary>();
const casesCache = new Map<Locale, CasesDictionary>();

/** Site copy for a locale, deep-merged over English so no key can ever be empty. */
export function getSite(locale: Locale): SiteDictionary {
  const cached = siteCache.get(locale);
  if (cached) return cached;
  const merged =
    locale === defaultLocale
      ? (en as SiteDictionary)
      : (deepMerge(en, siteRaw[locale]) as SiteDictionary);
  siteCache.set(locale, merged);
  return merged;
}

export function getCases(locale: Locale): CasesDictionary {
  const cached = casesCache.get(locale);
  if (cached) return cached;
  const merged =
    locale === defaultLocale
      ? (casesEn as CasesDictionary)
      : (deepMerge(casesEn, casesRaw[locale]) as CasesDictionary);
  casesCache.set(locale, merged);
  return merged;
}

/* ------------------------------------------------------------------ */
/* Content blocks                                                      */
/* ------------------------------------------------------------------ */

export type Card = { title: string; text: string };
export type Pair = { title: string; text: string };
export type Row = { k: string; v: string };
export type GroupItem = { title: string; items?: string[]; text?: string };
export type Faq = { q: string; a: string };

export type Block =
  | { type: "prose"; title: string; body: string[] }
  | { type: "cards"; title: string; lead?: string; items: Card[] }
  | { type: "table"; title: string; note?: string; rows: Row[] }
  | { type: "steps"; title: string; items: Pair[] }
  | { type: "groups"; title: string; items: GroupItem[] }
  | { type: "checklist"; title: string; items: string[]; note?: string }
  | { type: "list"; title: string; items: string[]; note?: string }
  | { type: "faq"; title: string; items: Faq[] };

export type PageKey = keyof SiteDictionary["pages"];

export type PageContent = {
  hero: { eyebrow: string; title: string; lead: string };
  blocks: Block[];
};

export function getPage(locale: Locale, key: PageKey): PageContent {
  const page = getSite(locale).pages[key] as {
    hero: { eyebrow: string; title: string; lead: string };
    blocks: unknown;
  };
  return { hero: page.hero, blocks: (page.blocks ?? []) as Block[] };
}

/** All FAQ entries of a page, for FAQPage structured data. */
export function getPageFaqs(locale: Locale, key: PageKey): Faq[] {
  return getPage(locale, key).blocks
    .filter((b): b is Extract<Block, { type: "faq" }> => b.type === "faq")
    .flatMap((b) => b.items);
}