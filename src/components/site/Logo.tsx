import Image from "next/image";
import Link from "next/link";

/** Brand logo (red hexagon monogram) rendered from the cleaned local PNG. */
export function LogoMark({
  className = "h-7 w-7",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo-jumoim.png"
      alt=""
      width={512}
      height={479}
      priority={priority}
      className={`${className} w-auto shrink-0`}
    />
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
      <LogoMark className="h-8" priority />
      <span className="text-[1.15rem] font-bold leading-none tracking-[0.16em]">JUMOIM</span>
    </Link>
  );
}