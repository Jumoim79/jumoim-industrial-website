import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CaseCard } from "@/components/site/CaseCard";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { caseRegistry } from "@/content/cases/registry";
import { isLocale, type Locale } from "@/i18n/config";
import { getCases, getSite } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const dict = getSite(locale);
  return pageMetadata({
    locale,
    path: "/case-studies",
    title: dict.meta.pages.cases.title,
    description: dict.meta.pages.cases.description,
    image: "/images/cases/case-01-cover.webp",
  });
}

export default function CaseStudiesPage({ params }: Props) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const dict = getSite(locale);
  const casesDict = getCases(locale);
  const items = [...caseRegistry].sort((a, b) => a.order - b.order);
  const c = dict.cases;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: dict.common.home, path: "/" },
          { name: dict.nav.cases, path: "/case-studies" },
        ])}
      />

      <section className="relative overflow-hidden bg-ink text-white">
        <div className="dark-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="wrap relative pb-14 pt-10 lg:pb-20 lg:pt-14">
          <Breadcrumbs
            locale={locale}
            tone="dark"
            label={dict.common.breadcrumb}
            crumbs={[
              { name: dict.common.home, path: "/" },
              { name: dict.nav.cases, path: "/case-studies" },
            ]}
          />
          <p className="mono mt-8 flex items-center gap-2 text-steel-300">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            {c.hero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06]">
            {c.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-steel-300">
            {c.hero.lead}
          </p>
        </div>
      </section>

      <section className="border-t border-line bg-white py-8">
        <div className="wrap">
          <div className="flex flex-col gap-2 border-l-2 border-accent pl-5">
            <p className="text-sm font-semibold text-ink">{c.note.title}</p>
            <p className="max-w-4xl text-sm leading-relaxed text-steel">{c.note.text}</p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 md:py-20">
        <div className="wrap">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <CaseCard
                key={item.slug}
                locale={locale}
                item={item}
                data={casesDict.items[item.slug as keyof typeof casesDict.items]}
                dict={dict}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}