export const locales = [
  "en",
  "zh",
  "de",
  "fr",
  "ja",
  "ko",
  "es",
  "it",
  "nl",
  "pt",
  "sv",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeMeta: Record<
  Locale,
  { label: string; htmlLang: string; hreflang: string; ogLocale: string }
> = {
  en: { label: "English", htmlLang: "en", hreflang: "en", ogLocale: "en_US" },
  zh: { label: "简体中文", htmlLang: "zh-CN", hreflang: "zh-CN", ogLocale: "zh_CN" },
  de: { label: "Deutsch", htmlLang: "de", hreflang: "de", ogLocale: "de_DE" },
  fr: { label: "Français", htmlLang: "fr", hreflang: "fr", ogLocale: "fr_FR" },
  ja: { label: "日本語", htmlLang: "ja", hreflang: "ja", ogLocale: "ja_JP" },
  ko: { label: "한국어", htmlLang: "ko", hreflang: "ko", ogLocale: "ko_KR" },
  es: { label: "Español", htmlLang: "es", hreflang: "es", ogLocale: "es_ES" },
  it: { label: "Italiano", htmlLang: "it", hreflang: "it", ogLocale: "it_IT" },
  nl: { label: "Nederlands", htmlLang: "nl", hreflang: "nl", ogLocale: "nl_NL" },
  pt: { label: "Português", htmlLang: "pt", hreflang: "pt", ogLocale: "pt_PT" },
  sv: { label: "Svenska", htmlLang: "sv", hreflang: "sv", ogLocale: "sv_SE" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
