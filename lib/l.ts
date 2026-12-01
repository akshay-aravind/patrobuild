export type L<T = string> = { en: T; ar: T };
export type Locale = "en" | "ar";

/** Pick the localised value. */
export const pick = <T,>(v: L<T>, locale: string): T => (locale === "ar" ? v.ar : v.en);
