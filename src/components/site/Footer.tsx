import Link from "next/link";
import { company, mailtoLink, whatsappLink } from "@/config/company";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { getSite } from "@/lib/i18n";
import { LogoMark } from "./Logo";
import { IconMail, IconWhatsApp } from "./icons";

export function Footer({ locale }: { locale: Locale }) {
  const t = getSite(locale);
  const p = (path: string) => (path === "/" ? `/${locale}` : `/${locale}${path}`);
  const year = new Date().getFullYear();

  const capabilities = [
    { href: p("/plastic-mold"), label: t.nav.plasticMold },
    { href: p("/conformal-cooling-mold"), label: t.nav.conformalCooling },
    { href: p("/metal-mold"), label: t.nav.metalMold },
    { href: p("/cnc-machining"), label: t.nav.cnc },
    { href: p("/metal-3d-printing"), label: t.nav.metal3d },
    { href: p("/capabilities"), label: t.nav.allCapabilities },
  ];

  const companyLinks = [
    { href: p("/about"), label: t.nav.about },
    { href: p("/quality"), label: t.nav.quality },
    { href: p("/case-studies"), label: t.nav.cases },
    { href: p("/contact"), label: t.nav.contact },
  ];

  return (
    <footer className="bg-ink text-steel-300">
      <div className="wrap grid gap-12 border-b border-white/10 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2.5 text-white">
            <LogoMark className="h-8 w-8" />
            <span className="text-lg font-bold tracking-[0.16em]">JUMOIM</span>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{t.footer.blurb}</p>
          <p className="mt-6 text-xs leading-relaxed text-steel-300/80">{t.footer.note}</p>
        </div>

        <div className="lg:col-span-3">
          <p className="mono text-steel-300/70">{t.footer.divisionsTitle}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {capabilities.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="mono text-steel-300/70">{t.footer.companyTitle}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="mono text-steel-300/70">{t.footer.contactTitle}</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={mailtoLink("RFQ – JUMOIM")}
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <IconMail className="h-4 w-4 text-steel-300/70" />
                {company.email}
              </a>
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <IconWhatsApp className="h-4 w-4 text-steel-300/70" />
                {company.whatsapp.display}
              </a>
            </li>
            <li className="text-xs leading-relaxed text-steel-300/80">{t.common.responseNote}</li>
          </ul>
        </div>
      </div>

      <div className="wrap flex flex-col gap-5 py-7 text-xs lg:flex-row lg:items-center lg:justify-between">
        <p>
          © {year} {company.brand}. {t.footer.rights}
        </p>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {locales.map((l) => (
            <Link
              key={l}
              href={`/${l}`}
              hrefLang={localeMeta[l].htmlLang}
              lang={localeMeta[l].htmlLang}
              aria-current={l === locale ? "true" : undefined}
              className={`transition-colors hover:text-white ${l === locale ? "text-white" : ""}`}
            >
              {localeMeta[l].label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}