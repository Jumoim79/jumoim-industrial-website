import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { CtaBand } from "@/components/site/CtaBand";
import { JsonLd } from "@/components/site/JsonLd";
import { RfqForm } from "@/components/site/RfqForm";
import { IconCheck, IconClock, IconMail, IconShield, IconWhatsApp } from "@/components/site/icons";
import { company, mailtoLink, whatsappLink } from "@/config/company";
import { isLocale, type Locale } from "@/i18n/config";
import { getSite } from "@/lib/i18n";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const dict = getSite(locale);
  return pageMetadata({
    locale,
    path: "/contact",
    title: dict.meta.pages.contact.title,
    description: dict.meta.pages.contact.description,
    image: "/images/services/production-main.webp?v=11",
  });
}

export default function ContactPage({ params }: Props) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  const dict = getSite(locale);
  const c = dict.contact;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: dict.common.home, path: "/" },
          { name: dict.nav.contact, path: "/contact" },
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
              { name: dict.nav.contact, path: "/contact" },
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

      <section className="section bg-paper">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <RfqForm labels={c.form} />
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="border border-line bg-white p-6 md:p-7">
              <h2 className="text-lg font-semibold text-ink">{c.channels.title}</h2>
              <ul className="mt-5 space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-ink">
                    <IconMail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-steel-300">
                      {c.channels.emailLabel}
                    </p>
                    <a
                      href={mailtoLink("RFQ – JUMOIM")}
                      className="link-underline mt-1 block break-all text-[0.95rem] font-semibold text-ink"
                    >
                      {company.email}
                    </a>
                    <p className="mt-1.5 text-xs leading-relaxed text-steel">{c.channels.emailNote}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-ink">
                    <IconWhatsApp className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-steel-300">
                      {c.channels.whatsappLabel}
                    </p>
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-1 block text-[0.95rem] font-semibold text-ink"
                    >
                      {company.whatsapp.display}
                    </a>
                    <p className="mt-1.5 text-xs leading-relaxed text-steel">{c.channels.whatsappNote}</p>
                  </div>
                </li>
                <li className="flex gap-4 border-t border-line pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-ink">
                    <IconClock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-steel-300">
                      {c.channels.responseLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-steel">{c.channels.responseValue}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-ink">
                    <IconShield className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-steel-300">
                      {c.channels.languageLabel}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-steel">{c.channels.languageValue}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="border border-line bg-white p-6 md:p-7">
              <h2 className="text-lg font-semibold text-ink">{c.checklist.title}</h2>
              <ul className="mt-5 space-y-3">
                {c.checklist.items.map((entry) => (
                  <li key={entry} className="flex gap-3 text-sm leading-relaxed text-steel">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-patina" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l-2 border-accent bg-white p-6 md:p-7">
              <h2 className="text-base font-semibold text-ink">{c.nda.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-steel">{c.nda.text}</p>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand locale={locale} dict={dict} />
    </>
  );
}