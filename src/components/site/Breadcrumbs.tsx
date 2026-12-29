import Link from "next/link";
import { localePath, type Crumb } from "@/lib/seo";
import type { Locale } from "@/i18n/config";

export function Breadcrumbs({
  locale,
  crumbs,
  label,
  tone = "light",
}: {
  locale: Locale;
  crumbs: Crumb[];
  label: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <nav aria-label={label}>
      <ol
        className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${
          dark ? "text-steel-300" : "text-steel-300"
        }`}
      >
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-2">
              {index > 0 ? <span aria-hidden="true">/</span> : null}
              {isLast ? (
                <span className={dark ? "text-white" : "text-steel"} aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link
                  href={localePath(locale, crumb.path)}
                  className="transition-colors hover:text-accent"
                >
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}