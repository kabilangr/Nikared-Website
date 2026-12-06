import { SITE, absUrl } from "@/lib/site";
import { SERVICES } from "@/lib/content/services";
import { INDUSTRIES } from "@/lib/content/industries";
import { PRODUCTS } from "@/lib/content/products";
import { getAllPosts } from "@/lib/content/blog";

// Prerendered to /llms.txt at build time under `output: "export"`.
export const dynamic = "force-static";

const link = (label: string, path: string, note?: string) =>
  `- [${label}](${absUrl(path)})${note ? `: ${note}` : ""}`;

/** llms.txt (llmstxt.org): a Markdown index of the site for AI assistants. */
export function GET() {
  const { llms } = SITE;
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    llms.details,
    "",
    `## ${llms.sections.services}`,
    "",
    ...SERVICES.map((s) => link(s.name, `/services/${s.slug}`, s.description)),
    "",
    `## ${llms.sections.industries}`,
    "",
    ...INDUSTRIES.map((i) => link(i.name, `/industries/${i.slug}`, i.description)),
    "",
    `## ${llms.sections.products}`,
    "",
    ...PRODUCTS.map((p) =>
      link(p.name, `/products/${p.slug}`, `${p.tagline}${p.status === "live" ? "" : ` (${llms.comingSoon})`}`),
    ),
    "",
    `## ${llms.sections.blog}`,
    "",
    ...getAllPosts().map((p) => link(p.title, `/blog/${p.slug}`, p.description)),
    "",
    `## ${llms.sections.company}`,
    "",
    ...llms.company.map((c) => link(c.label, c.path, c.note)),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
