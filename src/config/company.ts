/**
 * Central company facts. Change here once — every page, mailto link,
 * WhatsApp deep link and structured-data block reads from this file.
 */
export const company = {
  brand: "JUMOIM",
  legalName: "JUMOIM",
  siteUrl: "https://www.jumoim.com",
  email: "jumoim79@gmail.com",
  whatsapp: {
    display: "+86 150 1677 3191",
    digits: "8615016773191",
  },
  logoPath: "/logo-jumoim.png",
  /** Public profile links already verified by the business owner. Keep empty when unknown. */
  social: [] as string[],
};

export function whatsappLink(text?: string): string {
  const base = `https://wa.me/${company.whatsapp.digits}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function mailtoLink(subject: string, body?: string): string {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${company.email}?${params.join("&")}`;
}
