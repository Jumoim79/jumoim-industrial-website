import Image from "next/image";
import Link from "next/link";
import type { CaseRegistryItem } from "@/content/cases/registry";
import type { Locale } from "@/i18n/config";
import type { CasesDictionary, SiteDictionary } from "@/lib/i18n";
import { localePath } from "@/lib/seo";
import { IconArrowRight } from "./icons";

export function CaseCard({
  locale,
  item,
  data,
  dict,
}: {
  locale: Locale;
  item: CaseRegistryItem;
  data: CasesDictionary["items"][keyof CasesDictionary["items"]];
  dict: SiteDictionary;
}) {
  const divisionLabel = dict.cases.filters[item.division];
  return (
    <article className="group flex h-full flex-col border border-line bg-white">
      <Link
        href={localePath(locale, `/case-studies/${item.slug}`)}
        className="relative block aspect-[16/10] overflow-hidden bg-ink"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={item.cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="mono flex items-center gap-2 text-steel-300">
          <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
          {divisionLabel}
        </p>
        <h3 className="mt-3 text-[1.0625rem] font-semibold leading-snug text-ink">
          <Link href={localePath(locale, `/case-studies/${item.slug}`)} className="hover:text-accent">
            {data.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-steel">{data.summary}</p>
        <Link
          href={localePath(locale, `/case-studies/${item.slug}`)}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          {dict.common.readStudy}
          <IconArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}