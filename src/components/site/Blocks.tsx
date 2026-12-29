import type { Block } from "@/lib/i18n";
import { SectionHead } from "./SectionHead";
import { IconCheck } from "./icons";

function Shell({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const light = index % 2 === 0;
  return (
    <section
      className={`${light ? "bg-white" : "bg-paper"} border-t border-line py-14 md:py-20`}
      aria-label={undefined}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}

function Prose({ block }: { block: Extract<Block, { type: "prose" }> }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5">
        <h2 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.14] text-ink">
          {block.title}
        </h2>
        <span className="mt-6 block h-[3px] w-12 bg-accent" aria-hidden="true" />
      </div>
      <div className="space-y-5 lg:col-span-7">
        {block.body.map((paragraph, i) => (
          <p key={i} className="text-[0.975rem] leading-[1.75] text-steel md:text-[1.0625rem]">
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

function Cards({ block }: { block: Extract<Block, { type: "cards" }> }) {
  const cols =
    block.items.length >= 4
      ? "sm:grid-cols-2 xl:grid-cols-4"
      : block.items.length === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2";
  return (
    <div>
      <SectionHead title={block.title} lead={block.lead} />
      <ul className={`mt-10 grid gap-px overflow-hidden border border-line bg-line ${cols}`}>
        {block.items.map((item) => (
          <li key={item.title} className="group bg-white p-6 transition-colors hover:bg-mist md:p-7">
            <h3 className="text-[1.0625rem] font-semibold leading-snug text-ink">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-steel">{item.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SpecTable({ block }: { block: Extract<Block, { type: "table" }> }) {
  return (
    <div>
      <SectionHead title={block.title} />
      <dl className="mt-10 border-t border-line">
        {block.rows.map((row) => (
          <div
            key={row.k}
            className="grid gap-1.5 border-b border-line py-4 md:grid-cols-12 md:gap-6 md:py-5"
          >
            <dt className="text-sm font-semibold text-ink md:col-span-4">{row.k}</dt>
            <dd className="text-sm leading-relaxed text-steel md:col-span-8">{row.v}</dd>
          </div>
        ))}
      </dl>
      {block.note ? (
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-steel-300">{block.note}</p>
      ) : null}
    </div>
  );
}

function Steps({ block }: { block: Extract<Block, { type: "steps" }> }) {
  return (
    <div>
      <SectionHead title={block.title} />
      <ol className="mt-10 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
        {block.items.map((item, index) => (
          <li key={item.title} className="flex gap-5 bg-white p-6 md:p-7">
            <span className="mono shrink-0 pt-1 text-accent">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-base font-semibold leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Groups({ block }: { block: Extract<Block, { type: "groups" }> }) {
  return (
    <div>
      <SectionHead title={block.title} />
      <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {block.items.map((group) => (
          <div key={group.title} className="bg-white p-6 md:p-7">
            <h3 className="text-[0.95rem] font-semibold text-ink">{group.title}</h3>
            {group.text ? (
              <p className="mt-3 text-sm leading-relaxed text-steel">{group.text}</p>
            ) : null}
            {group.items ? (
              <ul className="mt-4 space-y-2">
                {group.items.map((entry) => (
                  <li key={entry} className="flex gap-2.5 text-sm leading-relaxed text-steel">
                    <span className="mt-[7px] h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function Checklist({ block }: { block: Extract<Block, { type: "checklist" }> }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.16] text-ink">
          {block.title}
        </h2>
      </div>
      <div className="lg:col-span-8">
        <ul className="space-y-3.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3.5 text-[0.95rem] leading-relaxed text-steel">
              <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-patina" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {block.note ? (
          <p className="mt-6 border-l-2 border-accent pl-4 text-sm leading-relaxed text-steel">
            {block.note}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function BulletList({ block }: { block: Extract<Block, { type: "list" }> }) {
  return (
    <div>
      <SectionHead title={block.title} />
      <ul className="mt-9 grid gap-x-10 gap-y-3 md:grid-cols-2">
        {block.items.map((item) => (
          <li key={item} className="flex gap-3 border-b border-line pb-3 text-[0.95rem] leading-relaxed text-steel">
            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
      {block.note ? <p className="mt-5 text-sm text-steel-300">{block.note}</p> : null}
    </div>
  );
}

function Faq({ block }: { block: Extract<Block, { type: "faq" }> }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.16] text-ink">
          {block.title}
        </h2>
      </div>
      <div className="lg:col-span-8">
        <div className="border-t border-line">
          {block.items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[0.975rem] font-semibold text-ink">
                {item.q}
                <span
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center border border-line text-steel transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 text-[0.95rem] leading-relaxed text-steel">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <Shell key={`${block.type}-${index}`} index={index}>
          {block.type === "prose" ? <Prose block={block} /> : null}
          {block.type === "cards" ? <Cards block={block} /> : null}
          {block.type === "table" ? <SpecTable block={block} /> : null}
          {block.type === "steps" ? <Steps block={block} /> : null}
          {block.type === "groups" ? <Groups block={block} /> : null}
          {block.type === "checklist" ? <Checklist block={block} /> : null}
          {block.type === "list" ? <BulletList block={block} /> : null}
          {block.type === "faq" ? <Faq block={block} /> : null}
        </Shell>
      ))}
    </>
  );
}