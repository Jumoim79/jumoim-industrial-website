import type { MetadataRoute } from "next";
import { localeMeta, locales } from "@/i18n/config";
import { pageDefList } from "@/config/pages";
import { caseRegistry } from "@/content/cases/registry";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const routes = [
    { path: "", priority: 1.0 },
    ...pageDefList.map((def) => ({ path: def.path, priority: def.isService ? 0.9 : 0.7 })),
    { path: "/case-studies", priority: 0.8 },
    { path: "/contact", priority: 0.9 },
    ...caseRegistry.map((item) => ({ path: `/case-studies/${item.slug}`, priority: 0.7 })),
  ];

  const languages = Object.fromEntries(
    locales.map((locale) => [localeMeta[locale].hreflang, locale]),
  );

  for (const route of routes) {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path}`,
        lastModified: new Date(),
        changeFrequency: route.path.startsWith("/case-studies") ? "yearly" : "monthly",
        priority: route.priority,
        alternates: {
          languages: {
            ...Object.fromEntries(
              Object.entries(languages).map(([hreflang, loc]) => [
                hreflang,
                `${SITE_URL}/${loc}${route.path}`,
              ]),
            ),
            "x-default": `${SITE_URL}/en${route.path}`,
          },
        },
      });
    }
  }

  return entries;
}