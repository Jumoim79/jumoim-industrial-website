export function SectionHead({
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
}) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p
          className={`mono flex items-center gap-2 text-steel-300 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={`mt-3 text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.12] ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </Tag>
      {lead ? (
        <p
          className={`mt-4 text-[0.975rem] leading-relaxed md:text-[1.0625rem] ${
            dark ? "text-steel-300" : "text-steel"
          }`}
        >
          {lead}
        </p>
      ) : null}
    </div>
  );
}