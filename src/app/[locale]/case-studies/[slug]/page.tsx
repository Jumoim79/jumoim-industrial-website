import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { pageLabel } from "@/components/site/DetailPage";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { IconArrowRight, IconWhatsApp } from "@/components/site/icons";
import { whatsappLink } from "@/config/company";
import { pageDefs } from "@/config/pages";
import { caseRegistry, getCase } from "@/content/cases/registry";
import { isLocale, type Locale } from "@/i18n/config";
import { getCases, getSite } from "@/lib/i18n";
import { breadcrumbJsonLd, localePath, pageMetadata } from "@/lib/seo";

type Props = { params: { locale: string; slug: string } };

export function generateStaticParams() {
  return caseRegistry.map((item) => ({ slug: item.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const item = getCase(params.slug);
  const dict = getSite(locale);
  const casesDict = getCases(locale);
  if (!item) {
    return { title: dict.notFound.title, robots: { index: false, follow: false } };
  }
  const data = casesDict.items[item.slug as keyof typeof casesDict.items];
  return pageMetadata({
    locale,
    path: `/case-studies/${item.slug}`,
    title: `${data.title} | JUMOIM`,
    description: data.summary,
    image: item.cover,
    type: "article",
  });
}

export default function CaseDetailPage({ params }: Props) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const item = getCase(params.slug);
  if (!item) notFound();

  const dict = getSite(locale);
  const casesDict = getCases(locale);
  const data = casesDict.items[item.slug as keyof typeof casesDict.items];
  const c = dict.cases;
  const p = (path: string) => localePath(locale, path);
  const divisionLabel = dict.cases.filters[item.division];

  const sections = [
    { label: c.labels.challenge, text: data.challenge },
    { label: c.labels.approach, text: data.approach },
    { label: c.labels.verification, text: data.verification },
    { label: c.labels.outcome, text: data.outcome },
  ];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: dict.common.home, path: "/" },
          { name: dict.nav.cases, path: "/case-studies" },
          { name: data.title, path: `/case-studies/${item.slug}` },
        ])}
      />

      <section className="relative overflow-hidden bg-ink text-white">
        <div className="dark-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="wrap relative pb-14 pt-10 lg:pb-16 lg:pt-14">
          <Breadcrumbs
            locale={locale}
            tone="dark"
            label={dict.common.breadcrumb}
            crumbs={[
              { name: dict.common.home, path: "/" },
              { name: dict.nav.cases, path: "/case-studies" },
              { name: data.title, path: `/case-studies/${item.slug}` },
            ]}
          />
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mono flex items-center gap-2 text-steel-300">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                {divisionLabel}
              </p>
              <h1 className="mt-4 max-w-3xl text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08]">
                {data.title}
              </h1>
              <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-steel-300">
                {data.summary}
              </p>
              <p className="mono mt-6 text-steel-300">{data.sector}</p>
            </div>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link href={p("/contact")} className="btn btn-primary w-full sm:w-auto">
                {c.labels.similar}
                <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap -mt-px">
        <div className="relative aspect-[16/8] w-full overflow-hidden border border-line bg-ink">
          <Image
            src={item.cover}
            alt={data.title}
            fill
            priority
            sizes="100vw"
            className="object-cover grayscale contrast-105"
          />
        </div>
      </div>

      <section className="bg-white py-14 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {sections.map((section, index) => (
                <div key={section.label} className="grid gap-3 border-b border-line py-7 md:grid-cols-12 md:gap-6">
                  <div className="md:col-span-4">
                    <span className="mono text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <h2 className="mt-2 text-[1.0625rem] font-semibold leading-snug text-ink">
                      {section.label}
                    </h2>
                  </div>
                  <p className="text-[0.975rem] leading-[1.75] text-steel md:col-span-8">{section.text}</p>
                </div>
              ))}
            </div>

            {item.gallery.length ? (
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {item.gallery.map((src) => (
                  <div key={src} className="relative aspect-[16/10] overflow-hidden border border-line bg-ink">
                    <Image
                      src={src}
                      alt={data.title}
                      fill
                      sizes="(min-width: 640px) 40vw, 100vw"
                      className="object-cover grayscale"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="space-y-8 lg:col-span-4">
            <div className="border border-line bg-paper p-6">
              <p className="mono text-steel-300">{c.labels.scope}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink">{data.scope}</p>
            </div>

            <div className="border border-line bg-paper p-6">
              <p className="mono text-steel-300">{c.labels.specs}</p>
              <ul className="mt-4 space-y-3">
                {data.specs.map((spec) => (
                  <li key={spec} className="flex gap-2.5 text-sm leading-relaxed text-steel">
                    <span className="mt-[7px] h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-line bg-paper p-6">
              <p className="mono text-steel-300">{c.labels.related}</p>
              <ul className="mt-4 space-y-2.5">
                {item.related.map((key) => (
                  <li key={key}>
                    <Link
                      href={p(pageDefs[key].path)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
                    >
                      {pageLabel(dict, key)}
                      <IconArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-ink bg-ink p-6 text-white">
              <p className="text-[1.0625rem] font-semibold leading-snug">{c.labels.similar}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-steel-300">{dict.common.confidential}</p>
              <Link href={p("/contact")} className="btn btn-primary mt-5 w-full">
                {dict.common.requestQuote}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light mt-3 w-full"
              >
                <IconWhatsApp className="h-4 w-4" />
                {dict.common.whatsapp}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}