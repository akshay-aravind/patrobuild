import { useLocale } from "next-intl";
import { site } from "@/content/site";

export default function WhatsAppButton() {
  const label = useLocale() === "ar" ? "تحدث عبر واتساب" : "Chat on WhatsApp";
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-4 end-4 z-[60] flex h-12 w-12 items-center justify-center bg-ember text-ink transition-colors duration-300 hover:bg-ink hover:text-ember md:bottom-6 md:end-6 md:h-14 md:w-14"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
        <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6L3 21z" strokeLinejoin="round" />
        <path d="M9 9.5c.3 2.2 2.3 4.2 4.6 4.8l1.2-1.2-1.8-1-.8.6c-.9-.4-1.6-1.1-2-2l.6-.8-1-1.8L9 9.5z" fill="currentColor" stroke="none" />
      </svg>
    </a>
  );
}
