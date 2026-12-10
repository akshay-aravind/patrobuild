"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button, { ExternalButton } from "@/components/ui/Button";
import { enquirySchema, type EnquiryValues } from "@/lib/schemas";
import { groups, allCategories } from "@/content/catalogue";
import { copy } from "@/content/copy";
import { site, whatsappLink } from "@/content/site";
import { pick } from "@/lib/l";

const field = "w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-base text-ink outline-none transition-colors duration-300 placeholder:text-slate/70 focus:border-ember focus-visible:outline-none";

function Field({ id, label, optional, error, children, className = "" }: { id: string; label: string; optional?: string; error?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="t-label flex justify-between text-slate">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal">{optional}</span>}
      </label>
      {children}
      <p id={`${id}-err`} role={error ? "alert" : undefined} className="min-h-[1.4rem] pt-1 text-sm text-ember-deep">{error}</p>
    </div>
  );
}

/** `defaultCategory` pre-selects a category; otherwise `?category=<slug>` in the URL does. */
export default function EnquiryForm({ defaultCategory }: { defaultCategory?: string }) {
  const locale = useLocale();
  const f = copy.form;
  const t = (k: keyof typeof f) => pick(f[k], locale);
  const params = useSearchParams();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "fail">("idle");

  const { register, handleSubmit, reset, setValue, getValues, formState: { errors } } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", company: "", email: "", phone: "", category: "", quantity: "", requirements: "", message: "", website: "" },
    mode: "onTouched",
  });

  const preset = defaultCategory ?? params.get("category");
  useEffect(() => {
    if (preset && allCategories.some((c) => c.category.slug === preset)) setValue("category", preset);
  }, [preset, setValue]);

  const err = (k?: string) => (k ? t(k === "email" ? "invalidEmail" : k === "phone" ? "invalidPhone" : "required") : undefined);

  const summary = () => {
    const v = getValues();
    const cat = allCategories.find((c) => c.category.slug === v.category);
    return [
      `PatroBuild enquiry`,
      `Name: ${v.name}`,
      `Company: ${v.company}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      `Category: ${cat ? cat.category.name.en : v.category}`,
      `Quantity: ${v.quantity || "-"}`,
      `Requirements: ${v.requirements}`,
      v.message ? `Message: ${v.message}` : "",
    ].filter(Boolean).join("\n");
  };

  // Sent straight from the browser to Web3Forms, which emails it to the inbox tied to the access key.
  const submit = handleSubmit(async (v) => {
    if (v.website) { setStatus("done"); reset(); return; } // honeypot: pretend success to bots
    setStatus("sending");
    const cat = allCategories.find((c) => c.category.slug === v.category);
    const categoryName = cat ? `${cat.group.letter} · ${cat.category.name.en}` : v.category;
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `Enquiry: ${categoryName} — ${v.company}`,
          from_name: "PatroBuild website",
          replyto: v.email,
          botcheck: false,
          Name: v.name,
          Company: v.company,
          email: v.email,
          Phone: v.phone,
          Category: categoryName,
          "Estimated quantity": v.quantity || "-",
          "Project requirements": v.requirements,
          "Additional message": v.message || "-",
          Language: locale,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("done");
        reset();
      } else setStatus("fail");
    } catch {
      setStatus("fail");
    }
  });

  if (status === "done") {
    return (
      <div role="status" className="py-8">
        <svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="#E76B35" strokeWidth="2" aria-hidden>
          <rect x="1" y="1" width="54" height="54" />
          <path d="M14 29l9 9 19-20" />
        </svg>
        <h3 className="t-title mt-8">{t("successTitle")}</h3>
        <p className="mt-4 max-w-md text-slate">{t("successText")}</p>
        <div className="mt-8"><Button type="button" variant="outline" onClick={() => setStatus("idle")}>{t("another")}</Button></div>
      </div>
    );
  }

  const cats = groups.map((g) => ({ g, items: g.categories }));

  return (
    <form onSubmit={submit} noValidate aria-label={t("title")}>
      <div className="grid gap-x-8 sm:grid-cols-2">
        <Field id="e-name" label={t("name")} error={err(errors.name?.message)}>
          <input id="e-name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="e-name-err" className={field} {...register("name")} />
        </Field>
        <Field id="e-company" label={t("company")} error={err(errors.company?.message)}>
          <input id="e-company" autoComplete="organization" aria-invalid={!!errors.company} aria-describedby="e-company-err" className={field} {...register("company")} />
        </Field>
        <Field id="e-email" label={t("email")} error={err(errors.email?.message)}>
          <input id="e-email" type="email" inputMode="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="e-email-err" className={field} {...register("email")} />
        </Field>
        <Field id="e-phone" label={t("phone")} error={err(errors.phone?.message)}>
          <input id="e-phone" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="e-phone-err" className={field} {...register("phone")} />
        </Field>
        <Field id="e-category" label={t("category")} error={err(errors.category?.message)}>
          <select id="e-category" aria-invalid={!!errors.category} aria-describedby="e-category-err" className={`${field} cursor-pointer`} {...register("category")}>
            <option value="">{t("categoryPlaceholder")}</option>
            {cats.map(({ g, items }) => (
              <optgroup key={g.slug} label={`${g.letter} — ${pick(g.name, locale)}`}>
                {items.map((c) => <option key={c.slug} value={c.slug}>{pick(c.name, locale)}</option>)}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field id="e-quantity" label={t("quantity")} optional={t("optional")}>
          <input id="e-quantity" placeholder={t("quantityHint")} className={field} {...register("quantity")} />
        </Field>
        <Field id="e-req" label={t("requirements")} error={err(errors.requirements?.message)} className="sm:col-span-2">
          <textarea id="e-req" rows={3} placeholder={t("requirementsHint")} aria-invalid={!!errors.requirements} aria-describedby="e-req-err" className={`${field} resize-y`} {...register("requirements")} />
        </Field>
        <Field id="e-msg" label={t("message")} optional={t("optional")} className="sm:col-span-2">
          <textarea id="e-msg" rows={2} className={`${field} resize-y`} {...register("message")} />
        </Field>
      </div>
      <input tabIndex={-1} autoComplete="off" aria-hidden className="absolute -start-[9999px] h-0 w-0 opacity-0" {...register("website")} />

      {status === "fail" && (
        <div role="alert" className="mb-6 border border-ember-deep/50 bg-ember/10 p-5">
          <p className="font-medium">{t("failTitle")}</p>
          <p className="mt-1 text-sm text-slate">{t("failText")}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <ExternalButton href={whatsappLink(summary())} target="_blank" rel="noopener noreferrer" variant="dark" className="!py-3">{t("viaWhatsapp")}</ExternalButton>
            <ExternalButton href={`mailto:${site.email}?subject=${encodeURIComponent("PatroBuild enquiry")}&body=${encodeURIComponent(summary())}`} variant="outline" className="!py-3">{t("viaEmail")}</ExternalButton>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="dark" disabled={status === "sending"} className="sm:min-w-[14rem]">{status === "sending" ? t("sending") : t("submit")}</Button>
        <p className="text-sm text-slate">{t("privacy")}</p>
      </div>
    </form>
  );
}
