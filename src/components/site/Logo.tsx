import Link from "next/link";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="8" y="8" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
      <path d="M16 1V8M16 24V31M1 16H8M24 16H31" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="16" cy="16" r="2.6" fill="#e85c1a" />
    </svg>
  );
}

export function Logo({
  href,
  label = "JUMOIM",
  invert = false,
  className = "",
}: {
  href: string;
  label?: string;
  invert?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={`inline-flex items-center gap-2.5 ${invert ? "text-white" : "text-ink"} ${className}`}
    >
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="text-[1.15rem] font-bold tracking-[0.16em] leading-none">JUMOIM</span>
    </Link>
  );
}