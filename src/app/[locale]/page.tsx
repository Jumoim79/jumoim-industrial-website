import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/site/CtaBand";
import { CaseCard } from "@/components/site/CaseCard";
import { SectionHead } from "@/components/site/SectionHead";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconClock,
  IconCube,
  IconRuler,
  IconShield,
} from "@/components/site/icons";
import { whatsappLink } from "@/config/company";
import { featuredCases } from "@/content/cases/registry";
import { isLocale, type Locale } from "@/i18n/config";
import { getCases, getSite } from "@/lib/i18n";
import { localePath, pageMetadata } from "@/lib/seo";

type Props = { params: { locale: string } };

const STAT_VALUES = ["±0.01 mm", "24 h", "3", "100%"];
const STAT_ICONS = [IconRuler, IconClock, IconCube, IconShield];
const FILE_FORMATS = "STEP · IGES · X_T · STL · DWG · DXF · PDF";

const divisionCards: {
  key: "plasticMold" | "metalMold" | "parts";
  href: string;
  image: string;
  extra: { key: "conformalCooling" | "cnc" | "metal3d"; href: string }[];
}[] = [
  {
    key: "plasticMold",
    href: "/plastic-mold",
    image: "/images/home/plastic-mold-home.webp?v=10",
    extra: [{ key: "conformalCooling", href: "/conformal-cooling-mold" }],
  },
  {
    key: "metalMold",
    href: "/metal-mold",
    image: "/images/home/metal-mold-home.webp?v=10",
    extra: [],
  },
  {
    key: "parts",
    href: "/capabilities",
    image: "/images/home/production-home.webp?v=10",
    extra: [
      { key: "cnc", href: "/cnc-machining" },
      { key: "metal3d", href: "/metal-3d-printing" },
    ],
  },
];

export function generateMetadata({ params }: Props): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const dict = getSite(locale);
  return pageMetadata({
    locale,
    path: "/",
    title: dict.meta.pages.home.title,
    description: dict.meta.pages.home.description,
    image: "/images/home/hero-mold.webp?v=10",
  });
}

export default function HomePage({ params }: Props) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const dict = getSite(locale);
  const casesDict = getCases(locale);
  const p = (path: string) => localePath(locale, path);
  const { hero, capabilities, process, advantages, industries, cases, quality } = dict.home;
  const cc = dict.divisions.conformalCooling;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="dark-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute -left-32 top-24 h-80 w-80 rounded-full bg-patina/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="wrap relative grid gap-12 pb-14 pt-12 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-20 lg:pt-16">
          <div className="rise lg:col-span-7">
            <p className="mono flex items-center gap-2 text-steel-300">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.15rem,4.6vw,3.75rem)] font-semibold leading-[1.04]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-steel-300">
              {hero.lead}
            </p>
            <ul className="mt-8 grid gap-2.5">
              {hero.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-[0.95rem] text-white/90">
                  <IconCheck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-patina" />
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={p("/contact")} className="btn btn-primary">
                {dict.common.requestQuote}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href={p("/capabilities")} className="btn btn-outline-light">
                {dict.nav.capabilities}
              </Link>
            </div>
          </div>

          <div className="rise rise-2 lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10">
                <Image
                  src="/images/home/hero-mold.webp?v=10"
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover grayscale contrast-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-ink-800 px-4 py-3.5">
                <span className="mono text-steel-300">{dict.common.formatsLabel}</span>
                <span className="font-mono text-xs text-white/85">{FILE_FORMATS}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
            {STAT_VALUES.map((value, index) => {
              const Icon = STAT_ICONS[index];
              return (
                <div
                  key={value}
                  className="flex flex-col gap-3 border-b border-white/10 py-7 pr-6 lg:border-b-0 lg:border-l lg:border-white/10 lg:pl-7 lg:first:border-l-0 lg:first:pl-0"
                >
                  <dt className="flex items-center gap-2 font-mono text-[clamp(1.5rem,2.2vw,2rem)] font-semibold text-white">
                    <Icon className="h-5 w-5 text-accent" />
                    {value}
                  </dt>
                  <dd className="text-xs leading-relaxed text-steel-300">{dict.home.statLabels[index]}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* Core capabilities */}
      <section className="section bg-white">
        <div className="wrap">
          <SectionHead eyebrow={capabilities.eyebrow} title={capabilities.title} lead={capabilities.lead} />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {divisionCards.map((card, index) => {
              const division = dict.divisions[card.key];
              return (
                <article key={card.key} className="group flex flex-col border border-line bg-white">
                  <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                    <Image
                      src={card.image}
                      alt={division.name}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6 md:p-7">
                    <span className="mono text-steel-300">0{index + 1}</span>
                    <h3 className="mt-2 text-xl font-semibold leading-snug text-ink">{division.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-steel">{division.summary}</p>
                    <ul className="mt-5 space-y-2">
                      {division.points.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-steel">
                          <span className="mt-[8px] h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-sm font-semibold">
                      <Link
                        href={p(card.href)}
                        className="inline-flex items-center gap-2 text-ink transition-colors hover:text-accent"
                      >
                        {dict.common.explore}
                        <IconArrowRight className="h-4 w-4" />
                      </Link>
                      {card.extra.map((extra) => (
                        <Link
                          key={extra.href}
                          href={p(extra.href)}
                          className="inline-flex items-center gap-1.5 text-steel transition-colors hover:text-accent"
                        >
                          {dict.divisions[extra.key].name}
                          <IconArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conformal cooling signature */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="dark-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="wrap relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-white/10">
              <Image
                src="/images/home/conformal-cooling-home.webp?v=10"
                alt={cc.name}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-tr from-ink/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="mono flex items-center gap-2 text-steel-300">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              {dict.pages.conformalCooling.hero.eyebrow}
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.1]">
              {dict.pages.conformalCooling.hero.title}
            </h2>
            <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-steel-300">{cc.summary}</p>
            <ul className="mt-6 grid gap-2.5">
              {cc.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-white/85">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-patina" />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={p("/conformal-cooling-mold")} className="btn btn-light">
                {dict.common.learnMore}
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
                {dict.common.whatsapp}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-paper">
        <div className="wrap">
          <SectionHead eyebrow={process.eyebrow} title={process.title} lead={process.lead} />
          <ol className="mt-12 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {process.steps.map((step, index) => (
              <li key={step.title} className="bg-paper p-6 transition-colors hover:bg-white md:p-7">
                <span className="mono text-accent">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[1.0625rem] font-semibold leading-snug text-ink">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Advantages */}
      <section className="section bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHead eyebrow={advantages.eyebrow} title={advantages.title} lead={advantages.lead} />
          </div>
          <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {advantages.items.map((item, index) => (
              <div key={item.title} className="bg-white p-6 md:p-7">
                <span className="mono text-steel-300">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-[1.0625rem] font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section bg-paper">
        <div className="wrap">
          <SectionHead eyebrow={industries.eyebrow} title={industries.title} />
          <ul className="mt-11 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {industries.items.map((item) => (
              <li key={item.title} className="border-t border-line pt-5">
                <h3 className="flex items-center gap-2.5 text-[1.0625rem] font-semibold text-ink">
                  <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Case studies */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead eyebrow={cases.eyebrow} title={cases.title} lead={cases.lead} />
            <Link
              href={p("/case-studies")}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              {dict.common.viewAllCases}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-11 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCases.map((item) => (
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

      {/* Quality */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="wrap relative grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <p className="mono flex items-center gap-2 text-steel-300">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              {quality.eyebrow}
            </p>
            <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.1]">
              {quality.title}
            </h2>
            <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-steel-300">
              {quality.lead}
            </p>
            <ul className="mt-8 grid gap-3">
              {quality.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-white/85">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-patina" />
                  {point}
                </li>
              ))}
            </ul>
            <Link href={p("/quality")} className="btn btn-light mt-8">
              {quality.cta}
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/10">
              <Image
                src="/images/home/quality-control-home.webp?v=10"
                alt={quality.title}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover grayscale"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}