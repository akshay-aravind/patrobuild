// Company identity: single source of truth.
// Contact details supplied by the owner.
export const site = {
  name: "PatroBuild",
  upper: "PATROBUILD",
  legalName: "Infinity Cart FZE LLC",
  // Production address (www is the primary host; the bare domain redirects to it on Vercel).
  // Canonical URLs, hreflang, the sitemap and structured data all use it. NEXT_PUBLIC_SITE_URL overrides it.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.patrobuild.com").replace(/\/$/, ""),
  // Google Search Console "HTML tag" verification code (only needed if you verify by meta tag instead of DNS).
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  // The group PatroBuild belongs to (used in structured data and the footer).
  parent: { name: "Patrons Group International", url: "https://www.patronsgroupinternational.com" },
  phone: "+971 585 956 727",
  phoneHref: "+971585956727",
  whatsapp: "971585956727",
  email: "info@patrobuild.com",
  address: { name: "Infinity Cart FZE LLC", city: "Sharjah", country: "United Arab Emirates" },
  // Web3Forms access key: enquiries are emailed to the inbox this key was created for.
  // It is public by design (it can only send to that inbox), so it ships in the browser bundle.
  web3formsKey: "d1992d43-0112-4f1d-9f3d-5725f23840c8",
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
