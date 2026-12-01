import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/schemas";
import { allCategories } from "@/content/catalogue";

export const runtime = "nodejs";

/**
 * Enquiry endpoint. It validates the submission and relays it by email through Resend's REST API.
 * Configure these environment variables to enable delivery:
 *   RESEND_API_KEY      – API key from resend.com
 *   ENQUIRY_TO_EMAIL    – inbox that receives enquiries
 *   ENQUIRY_FROM_EMAIL  – optional verified sender, e.g. "PatroBuild <enquiries@your-domain.com>"
 * Until they are set the endpoint answers 503 "not-configured" and the form offers WhatsApp / email instead.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  const v = parsed.data;
  if (v.website) return NextResponse.json({ ok: true }); // honeypot: pretend success to bots

  const key = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!key || !to) return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 });

  const cat = allCategories.find((c) => c.category.slug === v.category);
  const categoryName = cat ? `${cat.group.letter} · ${cat.category.name.en}` : v.category;
  const text = [
    `Name: ${v.name}`,
    `Company: ${v.company}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    `Category: ${categoryName}`,
    `Estimated quantity: ${v.quantity || "-"}`,
    "",
    "Project requirements:",
    v.requirements,
    "",
    "Additional message:",
    v.message || "-",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM_EMAIL || "PatroBuild Enquiries <onboarding@resend.dev>",
        to: [to],
        reply_to: v.email,
        subject: `Enquiry: ${categoryName} — ${v.company}`,
        text,
      }),
    });
    if (!res.ok) return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
  }
}
