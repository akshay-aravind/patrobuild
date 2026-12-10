import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { copy } from "@/content/copy";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | Construction & Industrial Materials`,
    short_name: site.name,
    description: copy.meta.description,
    start_url: "/en",
    scope: "/",
    display: "standalone",
    background_color: "#F2F0EB",
    theme_color: "#171918",
    lang: "en",
    categories: ["business", "shopping"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
