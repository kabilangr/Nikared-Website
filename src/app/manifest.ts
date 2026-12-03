import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

// With `output: "export"` this is prerendered to /manifest.webmanifest at build time.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} | ${SITE.tagline}`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: SITE.manifest.backgroundColor,
    theme_color: SITE.manifest.themeColor,
    lang: "en",
    categories: SITE.manifest.categories,
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
