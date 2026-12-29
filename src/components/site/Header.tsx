"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { company, mailtoLink, whatsappLink } from "@/config/company";
import type { Locale } from "@/i18n/config";
import type { SiteDictionary } from "@/lib/i18n";
import { Logo } from "./Logo";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { IconArrowUpRight, IconChevronDown, IconClose, IconMail, IconMenu, IconWhatsApp } from "./icons";

type Labels = Pick<SiteDictionary, "nav" | "common">;

function NavLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors hover:text-ink ${
        active ? "text-ink" : "text-steel"
      }`}
    >
      {children}
      {active ? <span className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-accent lg:-bottom-[22px]" /> : null}
    </Link>
  );
}

function Dropdown({
  label,
  href,
  active,
  items,
}: {
  label: string;
  href: string;
  active: boolean;
  items: { label: string; href: string }[];
}) {
  return (
    <div className="group relative">
      <Link
        href={href}
        className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors hover:text-ink ${
          active ? "text-ink" : "text-steel"
        }`}
      >
        {label}
        <IconChevronDown className="h-3.5 w-3.5 text-steel-300 transition-transform group-hover:rotate-180" />
      </Link>
      <div className="invisible absolute left-0 top-full z-50 w-80 translate-y-1 border border-line bg-white p-1.5 opacity-0 shadow-[0_24px_50px_-28px_rgba(10,20,24,0.55)] transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <ul>
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center justify-between px-3 py-2.5 text-sm text-steel transition-colors hover:bg-mist hover:text-ink"
              >
                {item.label}
                <IconArrowUpRight className="h-3.5 w-3.5 text-steel-300" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header({ locale, d }: { locale: Locale; d: Labels }) {
  const pathname = usePathname() ?? `/${locale}`;
  // The panel remembers which path it was opened on, so navigating closes it
  // without an effect or a state update during render.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;

  const p = (path: string) => (path === "/" ? `/${locale}` : `/${locale}${path}`);

  const capabilityItems = [
    { label: d.nav.plasticMold, href: p("/plastic-mold") },
    { label: d.nav.conformalCooling, href: p("/conformal-cooling-mold") },
    { label: d.nav.metalMold, href: p("/metal-mold") },
    { label: d.nav.cnc, href: p("/cnc-machining") },
    { label: d.nav.metal3d, href: p("/metal-3d-printing") },
    { label: d.nav.allCapabilities, href: p("/capabilities") },
  ];
  const companyItems = [
    { label: d.nav.about, href: p("/about") },
    { label: d.nav.quality, href: p("/quality") },
    { label: d.nav.contact, href: p("/contact") },
  ];

  const capActive = capabilityItems.some((item) => pathname.startsWith(item.href));
  const companyActive = companyItems.some((item) => pathname.startsWith(item.href));

  return (
    <header className="relative z-40">
      <div className="hidden bg-ink text-steel-300 md:block">
        <div className="wrap flex h-9 items-center justify-between gap-6 text-xs">
          <p className="truncate">{d.common.responseNote}</p>
          <div className="flex shrink-0 items-center gap-6">
            <a
              href={mailtoLink("RFQ – JUMOIM")}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <IconMail className="h-3.5 w-3.5" />
              {company.email}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <IconWhatsApp className="h-3.5 w-3.5" />
              {company.whatsapp.display}
            </a>
          </div>
        </div>
      </div>

      <div className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Logo href={p("/")} />

          <nav className="hidden items-center lg:flex" aria-label="Primary">
            <Dropdown
              label={d.nav.capabilities}
              href={p("/capabilities")}
              active={capActive}
              items={capabilityItems}
            />
            <NavLink href={p("/quality")} active={pathname.startsWith(p("/quality"))}>
              {d.nav.quality}
            </NavLink>
            <NavLink href={p("/case-studies")} active={pathname.startsWith(p("/case-studies"))}>
              {d.nav.cases}
            </NavLink>
            <Dropdown
              label={d.nav.company}
              href={p("/about")}
              active={companyActive}
              items={companyItems}
            />
          </nav>

          <div className="flex items-center gap-2">
            <LocaleSwitcher locale={locale} label={d.common.switchLanguage} />
            <Link href={p("/contact")} className="btn btn-primary hidden px-5 py-3 text-sm sm:inline-flex">
              {d.nav.quote}
              <IconArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpenFor((current) => (current === pathname ? null : pathname))}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? d.common.closeMenu : d.common.openMenu}
              className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-ink lg:hidden"
            >
              {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-line bg-paper shadow-[0_30px_60px_-30px_rgba(10,20,24,0.6)] lg:hidden"
          >
            <div className="wrap space-y-7 py-7">
              <div>
                <p className="mono text-steel-300">{d.nav.capabilities}</p>
                <ul className="mt-3 border-t border-line">
                  {capabilityItems.map((item) => (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        className="flex items-center justify-between py-3.5 text-base font-medium text-ink"
                      >
                        {item.label}
                        <IconArrowUpRight className="h-4 w-4 text-steel-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mono text-steel-300">{d.nav.company}</p>
                <ul className="mt-3 border-t border-line">
                  <li className="border-b border-line">
                    <Link href={p("/case-studies")} className="flex items-center justify-between py-3.5 text-base font-medium text-ink">
                      {d.nav.cases}
                      <IconArrowUpRight className="h-4 w-4 text-steel-300" />
                    </Link>
                  </li>
                  {companyItems.map((item) => (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        className="flex items-center justify-between py-3.5 text-base font-medium text-ink"
                      >
                        {item.label}
                        <IconArrowUpRight className="h-4 w-4 text-steel-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <Link href={p("/contact")} className="btn btn-primary w-full">
                  {d.nav.quote}
                  <IconArrowUpRight className="h-4 w-4" />
                </Link>
                <div className="flex flex-col gap-2 text-sm text-steel">
                  <a href={mailtoLink("RFQ – JUMOIM")} className="flex items-center gap-2">
                    <IconMail className="h-4 w-4 text-steel-300" />
                    {company.email}
                  </a>
                  <a
                    href={whatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <IconWhatsApp className="h-4 w-4 text-steel-300" />
                    {company.whatsapp.display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}