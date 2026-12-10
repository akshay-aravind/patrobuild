import TLink from "@/components/ui/TLink";
import Specimen from "@/components/ui/Specimen";
import { copy } from "@/content/copy";
import type { Group } from "@/content/catalogue";
import { pick } from "@/lib/l";

/** One row per category: code, name, description, material reference, enquire. The whole row opens the category. */
export function CategoryRows({ group, locale }: { group: Group; locale: string }) {
  const p = copy.products;
  return (
    <ol data-stagger className="border-t rule">
      {group.categories.map((c, i) => (
        <li key={c.slug} className="group/row relative border-b rule">
          <div className="grid items-center gap-x-6 gap-y-2 py-5 transition-colors duration-300 group-hover/row:bg-[color-mix(in_srgb,var(--fg)_5%,transparent)] md:grid-cols-12 md:py-6">
            <span className="t-label accent transition-transform duration-500 ease-[var(--ease-expo)] group-hover/row:translate-x-1 md:col-span-1 md:ps-2 rtl:group-hover/row:-translate-x-1">{group.letter}.{String(i + 1).padStart(2, "0")}</span>
            <h3 className="t-sub md:col-span-4">
              <TLink href={`/products/${group.slug}/${c.slug}`} className="after:absolute after:inset-0 hover:text-[var(--accent)]">{pick(c.name, locale)}</TLink>
            </h3>
            <p className="muted md:col-span-4">{pick(c.desc, locale)}</p>
            <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end md:pe-2">
              <div className="hidden aspect-[4/3] w-20 shrink-0 overflow-hidden border rule text-[var(--fg)] opacity-70 transition-[opacity,transform] duration-500 ease-[var(--ease-expo)] group-hover/row:scale-110 group-hover/row:opacity-100 lg:block">
                <Specimen pattern={c.pattern} />
              </div>
              <TLink href={`/contact?category=${c.slug}`} className="t-label link-line relative z-10 py-2 accent">{pick(p.enquire, locale)} →</TLink>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
