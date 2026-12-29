import Link from "next/link";
import { mailtoLink, whatsappLink } from "@/config/company";
import type { Locale } from "@/i18n/config";
import type { SiteDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/seo";
import { IconArrowRight, IconMail, IconWhatsApp } from "./icons";

export function CtaBand({
  locale,
  dict,
  title,
  lead,
}: {
  locale: Locale;
  dict: SiteDictionary;
  title?: string;
  lead?: string;
}) {
  const t = dict;
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div className="dark-grid absolute inset-0 opacity-80" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
        aria-hidden="true"
      />
      <div className="wrap relative grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <p className="mono flex items-center gap-2 text-steel-300">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            {t.home.cta.eyebrow}
          </p>
          <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08]">
            {title ?? t.home.cta.title}
          </h2>
          <p className="mt-5 max-w-xl text-[0.975rem] leading-relaxed text-steel-300">
            {lead ?? t.home.cta.lead}
          </p>
        </div>
        <div className="lg:col-span-5 lg:justify-self-end">
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link href={localePath(locale, "/contact")} className="btn btn-primary">
              {t.common.requestQuote}
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline-light"
            >
              <IconWhatsApp className="h-4 w-4" />
              {t.common.whatsapp}
            </a>
          </div>
          <div className="mt-5 grid gap-2 text-xs text-steel-300">
            <a
              href={mailtoLink("RFQ – JUMOIM")}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <IconMail className="h-4 w-4" />
              {t.common.emailUs}
            </a>
            <p>{t.common.confidential}</p>
          </div>
        </div>
      </div>
    </section>
  );
}