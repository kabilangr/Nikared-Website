/**
 * Products built and run by Nika Red. Rendered at /products and
 * /products/<slug>, and summarized on the home page.
 *
 * The content lives in src/content/products.json. Facts there mirror each
 * product's own site and store listing: when pricing or platforms change,
 * update the JSON. This module only types it and adds helpers.
 */

import productsData from "@/content/products.json";
import ui from "@/content/ui.json";
import { fill } from "./text";

export type Product = {
  slug: string;
  name: string;
  /** Native-script name shown beside the wordmark. */
  nativeName: string;
  meaning: string;
  /** "coming-soon" hides outbound links and shows a launch badge instead. */
  status: "live" | "coming-soon";
  /** Product website. Omit for products that have not launched yet. */
  url?: string;
  category: string;
  tagline: string;
  /** Meta description (aim for 140 to 160 characters). */
  description: string;
  summary: string;
  intro: string[];
  audience: string[];
  features: { icon: string; title: string; body: string }[];
  engineering: { title: string; body: string }[];
  /** Technologies used to build the product. */
  stack: string[];
  /** Blog post slugs about how the product was built, most relevant first. */
  posts?: string[];
  platforms: { label: string; status: "Live" | "Coming soon"; href?: string }[];
  pricing: string;
  /**
   * Privacy policy: an absolute URL on the product's own site, or a path on this
   * site for products without one (text in privacy.ts).
   */
  privacy: string;
  logo: string;
  logoAlt: string;
  /** Rounded app icon (true) or full-bleed square mark (false). */
  hero: { src: string; alt: string; width: number; height: number; kind: "phone" | "illustration" };
  gallery: { src: string; alt: string; width: number; height: number }[];
  accent: string;
  schema: {
    applicationCategory: string;
    operatingSystem: string;
    offers?: { price?: string; lowPrice?: string; priceCurrency: string };
  };
  /** Studio card on the about page: what the product shows about how we build. */
  studio: { kind: string; body: string; facts: string[]; post?: string };
};

export const PRODUCTS = productsData as Product[];

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}

/** Product site hostname, such as "valam.io". */
export function productHost(p: Product) {
  return p.url ? p.url.replace(/^https:\/\/|\/$/g, "") : undefined;
}

/**
 * Main outbound link for a product. A single live Google Play listing comes
 * first, because a visitor who wants the app should land on the store, not on
 * another website. Otherwise the product site, then any live listing.
 * Undefined for products that have not launched.
 */
export function productLink(p: Product): { href: string; label: string } | undefined {
  const live = p.platforms.filter((pl) => pl.status === "Live" && pl.href);
  const play = live.filter((pl) => pl.href!.includes("play.google.com"));
  if (play.length === 1) return { href: play[0].href!, label: ui.product.googlePlay };
  if (p.url) return { href: p.url, label: fill(ui.product.visit, { host: productHost(p) ?? "" }) };
  const store = live[0];
  if (!store?.href) return undefined;
  return { href: store.href, label: store.href.includes("play.google.com") ? ui.product.googlePlay : fill(ui.product.open, { name: p.name }) };
}
