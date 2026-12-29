import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageDefs } from "@/config/pages";
import { whatsappLink } from "@/config/company";
import { casesForPage } from "@/content/cases/registry";
import type { Locale } from "@/i18n/config";
import {
  getCases,
  getPage,
  getPageFaqs,
  getSite,
  type PageKey,
  type SiteDictionary,
} from "@/lib/i18n";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  localePath,
  pageMetadata,
  serviceJsonLd,
} from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";
import { ContentBlocks } from "./Blocks";
import { CtaBand } from "./CtaBand";
import { CaseCard } from "./CaseCard";
import { JsonLd } from "./JsonLd";
import { SectionHead } from "./SectionHead";
import { IconArrowRight, IconWhatsApp } from "./icons";

export function pageLabel(dict: SiteDictionary, key: PageKey): string {
  const map: Record<PageKey, string> = {
    plasticMold: dict.nav.plasticMold,
    conformalCooling: dict.nav.conformalCooling,
    metalMold: dict.nav.metalMold,
    cnc: dict.nav.cnc,
    metal3d: dict.nav.metal3d,
    capabilities: dict.nav.allCapabilities,
    quality: dict.nav.quality,
    about: dict.nav.about,
  };
  return map[key];
}

export function detailMetadata(locale: Locale, pageKey: PageKey): Metadata {
  const dict = getSite(locale);
  const def = pageDefs[pageKey];
  const meta = dict.meta.pages[pageKey as keyof typeof dict.meta.pages];
  return pageMetadata({
    locale,
    path: def.path,
    title: meta.title,
    description: meta.description,
    image: def.heroImage,
  });
}

export function DetailPageView({ locale, pageKey }: { locale: Locale; pageKey: PageKey }) {
  const dict = getSite(locale);
  const content = getPage(locale, pageKey);
  const def = pageDefs[pageKey];
  const label = pageLabel(dict, pageKey);
  const casesDict = getCases(locale);
  const faqs = getPageFaqs(locale, pageKey);
  const relatedCases = casesForPage(pageKey);
  const p = (path: string) => localePath(locale, path);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: dict.common.home, path: "/" },
          { name: label, path: def.path },
        ])}
      />
      {def.isService ? (
        <JsonLd
          data={serviceJsonLd({
            locale,
            name: label,
            description: content.hero.lead,
            path: def.path,
          })}
        />
      ) : null}
      {faqs.length ? <JsonLd data={faqJsonLd(faqs)} /> : null}

      <section className="relative overflow-hidden bg-ink text-white">
        <div className="dark-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="wrap relative grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-6">
            <Breadcrumbs
              locale={locale}
              tone="dark"
              label={dict.common.breadcrumb}
              crumbs={[
                { name: dict.common.home, path: "/" },
                { name: label, path: def.path },
              ]}
            />
            <p className="mono mt-8 flex items-center gap-2 text-steel-300">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              {content.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.06]">
              {content.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-steel-300">
              {content.hero.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={p("/contact")} className="btn btn-primary">
                {dict.common.requestQuote}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                <IconWhatsApp className="h-4 w-4" />
                {dict.common.whatsapp}
              </a>
            </div>
            <p className="mt-5 text-xs text-steel-300">{dict.common.confidential}</p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-white/10">
              <Image
                src={def.heroImage}
                alt={content.hero.title}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover grayscale contrast-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <ContentBlocks blocks={content.blocks} />

      {def.related.length ? (
        <section className="border-t border-line bg-white py-14 md:py-20">
          <div className="wrap">
            <SectionHead title={dict.common.relatedPages} />
            <ul className="mt-9 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {def.related.map((key) => (
                <li key={key} className="bg-white">
                  <Link
                    href={p(pageDefs[key].path)}
                    className="group flex h-full flex-col justify-between gap-4 p-6 transition-colors hover:bg-mist"
                  >
                    <div>
                      <h3 className="text-[0.975rem] font-semibold text-ink">
                        {pageLabel(dict, key)}
                      </h3>
                      {getDivisionSummary(dict, key) ? (
                        <p className="mt-2 text-sm leading-relaxed text-steel">
                          {getDivisionSummary(dict, key)}
                        </p>
                      ) : null}
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink transition-colors group-hover:text-accent">
                      {dict.common.learnMore}
                      <IconArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {relatedCases.length ? (
        <section className="border-t border-line bg-paper py-14 md:py-20">
          <div className="wrap">
            <SectionHead title={dict.cases.hero.title} lead={dict.cases.hero.lead} />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCases.slice(0, 3).map((item) => (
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
      ) : null}

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}

function getDivisionSummary(dict: SiteDictionary, key: PageKey): string | undefined {
  const divisions = dict.divisions as Record<string, { summary: string } | undefined>;
  if (divisions[key]) return divisions[key]?.summary;
  if (key === "capabilities") return undefined;
  return undefined;
}