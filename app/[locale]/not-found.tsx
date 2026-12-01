import { useLocale } from "next-intl";
import Button from "@/components/ui/Button";
import { copy } from "@/content/copy";
import { pick } from "@/lib/l";

export default function NotFound() {
  const locale = useLocale();
  const n = copy.notFound;
  return (
    <section className="theme-dark section flex min-h-[100svh] flex-col justify-end pb-20 pt-40">
      <div className="guides" aria-hidden><div><div /></div></div>
      <div className="container-x relative">
        <p className="t-label mb-6 text-ember">{pick(n.label, locale)}</p>
        <h1 className="t-hero">{pick(n.title, locale)}</h1>
        <p className="t-lead mt-6 max-w-md muted">{pick(n.text, locale)}</p>
        <div className="mt-10"><Button href="/products">{pick(n.back, locale)}</Button></div>
      </div>
    </section>
  );
}
