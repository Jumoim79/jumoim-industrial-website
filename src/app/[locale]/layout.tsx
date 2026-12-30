import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { company } from "@/config/company";
import { isLocale, localeMeta, locales, type Locale } from "@/i18n/config";
import { getSite } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const site = getSite(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: site.meta.pages.home.title,
      template: "%s",
    },
    description: site.meta.pages.home.description,
    applicationName: company.brand,
    authors: [{ name: company.brand, url: SITE_URL }],
    icons: {
      icon: [
        { url: "/icon-192.png?v=2", type: "image/png", sizes: "192x192" },
        { url: "/favicon.ico?v=2", sizes: "any" },
      ],
      shortcut: "/favicon.ico?v=2",
      apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    formatDetection: { telephone: false },
    // Search-engine ownership verification (set the env vars in Vercel when you add the property there)
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      yandex: process.env.YANDEX_SITE_VERIFICATION || undefined,
      other: {
        ...(process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : {}),
        ...(process.env.BAIDU_SITE_VERIFICATION ? { "baidu-site-verification": process.env.BAIDU_SITE_VERIFICATION } : {}),
        ...(process.env.SOGOU_SITE_VERIFICATION ? { "sogou_site_verification": process.env.SOGOU_SITE_VERIFICATION } : {}),
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a1418",
  width: "device-width",
  initialScale: 1,
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const site = getSite(locale);

  return (
    <html lang={localeMeta[locale].htmlLang}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd(locale)) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          {site.common.skip}
        </a>
        <Header locale={locale} d={{ nav: site.nav, common: site.common }} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}