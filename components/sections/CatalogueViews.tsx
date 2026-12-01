import TLink from "@/components/ui/TLink";
import Specimen from "@/components/ui/Specimen";
import Reveal from "@/components/ui/Reveal";
import { copy } from "@/content/copy";
import type { Group } from "@/content/catalogue";
import { pick } from "@/lib/l";

const enquire = (slug: string) => `/contact?category=${slug}#enquiry`;

/** Editorial rows: number, name, description, material reference. Whole row opens the category. */
export function CategoryRows({ group, locale }: { group: Group; locale: string }) {
  const p = copy.products;
  return (
    <ol className="border-t rule">
      {group.categories.map((c, i) => (
        <Reveal as="li" key={c.slug} y={16} className="group/row relative border-b rule">
          <div className="grid items-center gap-x-6 gap-y-3 py-6 transition-colors duration-500 group-hover/row:bg-[color-mix(in_srgb,var(--fg)_5%,transparent)] md:grid-cols-12 md:py-7">
            <span className="t-label accent md:col-span-1 md:ps-2">{group.letter}.{String(i + 1).padStart(2, "0")}</span>
            <h3 className="t-sub md:col-span-4">
              <TLink href={`/products/${group.slug}/${c.slug}`} className="after:absolute after:inset-0 hover:text-[var(--accent)]">{pick(c.name, locale)}</TLink>
            </h3>
            <p className="muted md:col-span-4">{pick(c.desc, locale)}</p>
            <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end md:pe-2">
              <div className="hidden aspect-[4/3] w-24 shrink-0 overflow-hidden border rule text-[var(--fg)] opacity-70 transition-opacity group-hover/row:opacity-100 lg:block">
                <Specimen pattern={c.pattern} />
              </div>
              <TLink href={enquire(c.slug)} className="t-label link-line relative z-10 py-2 accent">{pick(p.enquire, locale)} →</TLink>
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

const tones = [
  "bg-ink text-paper",
  "bg-[#e5e2d9] text-ink",
  "bg-ember text-ink",
  "bg-graphite text-paper",
];
const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-5", "lg:col-span-7"];

/** Mosaic of material tiles with varied widths and tones. */
export function CategoryMosaic({ group, locale }: { group: Group; locale: string }) {
  const p = copy.products;
  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:gap-5">
      {group.categories.map((c, i) => {
        const wide = spans[i % spans.length] === "lg:col-span-7";
        return (
          <Reveal key={c.slug} y={24} className={`${spans[i % spans.length]}`}>
            <article className={`group/tile relative flex h-full flex-col ${tones[(i + group.categories.length) % tones.length]}`}>
              <div className={`${wide ? "aspect-[16/8]" : "aspect-[4/3]"} overflow-hidden`}>
                <div className="h-full w-full scale-100 opacity-80 transition-transform duration-[1200ms] ease-[var(--ease-expo)] group-hover/tile:scale-[1.06]">
                  <Specimen pattern={c.pattern} />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <span className="t-label opacity-80">{group.letter}.{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-sub mt-3">
                  <TLink href={`/products/${group.slug}/${c.slug}`} className="after:absolute after:inset-0">{pick(c.name, locale)}</TLink>
                </h3>
                <p className="mt-2 text-[0.95rem] opacity-80">{pick(c.desc, locale)}</p>
                <div className="relative z-10 mt-auto flex items-center justify-between pt-5">
                  <span className="t-label">{pick(p.discover, locale)} →</span>
                  <TLink href={enquire(c.slug)} className="t-label link-line py-1">{pick(p.enquire, locale)}</TLink>
                </div>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
