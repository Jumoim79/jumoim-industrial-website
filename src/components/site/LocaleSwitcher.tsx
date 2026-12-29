"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeMeta, locales, type Locale } from "@/i18n/config";
import { IconChevronDown, IconGlobe } from "./icons";

export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const segments = pathname.split("/");

  const hrefFor = (next: Locale) => {
    const parts = [...segments];
    parts[1] = next;
    const joined = parts.join("/");
    return joined.startsWith("/") ? joined : `/${next}`;
  };

  return (
    <details className="group relative">
      <summary
        className="flex cursor-pointer items-center gap-1.5 border border-line px-2.5 py-2 text-xs font-semibold uppercase tracking-wide text-steel transition-colors hover:border-ink hover:text-ink"
        aria-label={label}
      >
        <IconGlobe className="h-4 w-4 text-steel-300" />
        {locale}
        <IconChevronDown className="h-3.5 w-3.5 text-steel-300 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="absolute right-0 z-50 mt-1.5 w-52 border border-line bg-white p-1 shadow-[0_20px_40px_-24px_rgba(10,20,24,0.5)]">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={hrefFor(l)}
              hrefLang={localeMeta[l].htmlLang}
              lang={localeMeta[l].htmlLang}
              aria-current={l === locale ? "true" : undefined}
              onClick={(event) => {
                document.cookie = `NEXT_LOCALE=${l};path=/;max-age=31536000;samesite=lax`;
                const details = event.currentTarget.closest("details");
                details?.removeAttribute("open");
              }}
              className={`flex items-center justify-between px-3 py-2 text-sm transition-colors hover:bg-mist ${
                l === locale ? "font-semibold text-ink" : "text-steel"
              }`}
            >
              <span>{localeMeta[l].label}</span>
              {l === locale ? <span className="h-1.5 w-1.5 bg-accent" /> : null}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}