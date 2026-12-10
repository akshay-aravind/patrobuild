// Company identity: single source of truth.
// Contact details are the verified details already used by the owner's PatroPack site.
export const site = {
  name: "PatroBuild",
  upper: "PATROBUILD",
  legalName: "Infinity Cart FZE LLC",
  // Set NEXT_PUBLIC_SITE_URL when the production domain is known; canonical URLs and the sitemap use it.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "",
  phone: "+971 585 956 727",
  phoneHref: "+971585956727",
  whatsapp: "971585956727",
  email: "info@patropack.com",
  address: { name: "Infinity Cart FZE LLC", city: "Sharjah", country: "United Arab Emirates" },
  // Web3Forms access key: enquiries are emailed to the inbox this key was created for.
  // It is public by design (it can only send to that inbox), so it ships in the browser bundle.
  web3formsKey: "d1992d43-0112-4f1d-9f3d-5725f23840c8",
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
