import type { Metadata } from "next";
import { DetailPageView, detailMetadata } from "@/components/site/DetailPage";
import { isLocale, type Locale } from "@/i18n/config";

type Props = { params: { locale: string } };

export function generateMetadata({ params }: Props): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  return detailMetadata(locale, "conformalCooling");
}

export default function Page({ params }: Props) {
  const locale: Locale = isLocale(params.locale) ? params.locale : "en";
  return <DetailPageView locale={locale} pageKey="conformalCooling" />;
}