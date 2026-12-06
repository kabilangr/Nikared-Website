import type { MetadataRoute } from "next";
import { ROUTES, absUrl } from "@/lib/site";
import { SERVICES } from "@/lib/content/services";
import { INDUSTRIES } from "@/lib/content/industries";
import { getAllPosts } from "@/lib/content/blog";
import { PRODUCTS } from "@/lib/content/products";
import { PRIVACY_POLICIES } from "@/lib/content/privacy";

// Required for metadata routes under `output: "export"`.
export const dynamic = "force-static";

const abs = absUrl;

// With `output: "export"` this is prerendered to /sitemap.xml at build time.
// lastModified is set only where we know the real date (blog posts and the
// blog index). A build date on every URL changes on each deploy, and Google
// learns to ignore lastmod values that are not accurate.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestPost = posts[0] ? new Date(posts[0].updated ?? posts[0].date) : undefined;

  const staticRoutes = ROUTES.map((route) => ({
    url: abs(route.path),
    ...(route.path === "/blog" && latestPost ? { lastModified: latestPost } : {}),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: abs(`/services/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const industryRoutes = INDUSTRIES.map((i) => ({
    url: abs(`/industries/${i.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: abs(`/products/${p.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const policyRoutes = PRIVACY_POLICIES.map((p) => ({
    url: abs(`/products/${p.slug}/privacy`),
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  const postRoutes = posts.map((p) => ({
    url: abs(`/blog/${p.slug}`),
    lastModified: new Date(p.updated ?? p.date),
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...productRoutes, ...policyRoutes, ...industryRoutes, ...postRoutes];
}
