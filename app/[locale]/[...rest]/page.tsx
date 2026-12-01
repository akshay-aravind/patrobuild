import { notFound } from "next/navigation";

// Unmatched routes fall through to the localised not-found page.
export default function CatchAll() {
  notFound();
}
