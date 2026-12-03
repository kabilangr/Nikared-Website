/**
 * Single source of truth for site-wide constants used across metadata,
 * structured data, the sitemap, robots, and the web manifest. The values live
 * in src/content/site.json.
 */

import siteData from "@/content/site.json";

export const SITE_URL = siteData.url;

/** Normalizes a route path to the trailing-slash form the static export serves. */
export function routePath(path: string) {
  if (path === "/" || path === "") return "/";
  return path.endsWith("/") ? path : `${path}/`;
}

/** Absolute URL for a route, matching canonical, sitemap, and schema URLs. */
export function absUrl(path: string) {
  return `${SITE_URL}${routePath(path)}`;
}

/** Site-wide facts and settings. Edit src/content/site.json, not this file. */
export const SITE = {
  ...siteData,
  /** Raster logo: social platforms don't reliably render SVG for OG/schema. */
  logo: `${siteData.url}${siteData.logoPath}`,
  ogImage: `${siteData.url}${siteData.ogImage.url}`,
  ogImageMeta: siteData.ogImage,
};

type ChangeFrequency = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

/** Canonical routes, reused by the sitemap and breadcrumb builders. */
export const ROUTES = siteData.routes as { path: string; name: string; changeFrequency: ChangeFrequency; priority: number }[];
