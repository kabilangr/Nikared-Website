/**
 * Service detail content. Each entry renders a page at /services/<slug> and
 * feeds the Services hub, the sitemap, and Service JSON-LD. The content
 * lives in src/content/services.json.
 */

import servicesData from "@/content/services.json";
import type { LinkItem, Title } from "./text";

export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  number: string;
  icon: string;
  name: string;
  /** Keyword-bearing <title> (about 50 characters before " | Nika Red"). */
  seoTitle: string;
  /** Short name used in nav, cards, and breadcrumbs. */
  shortName: string;
  /** The name as it reads mid-sentence, e.g. "edge AI and machine learning". */
  inSentence: string;
  /** Meta description (aim for 140 to 160 characters). */
  description: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  audience: string;
  problems: { title: string; body: string }[];
  deliverables: { title: string; body: string }[];
  approach: { title: string; body: string }[];
  stack: string[];
  faqs: Faq[];
  keywords: string[];
  /** Optional research projects shown on the service page. */
  research?: {
    title: Title;
    intro: string;
    items: {
      name: string;
      kicker: string;
      logo: string;
      logoAlt: string;
      body: string;
      facts: { value: string; label: string }[];
      links: LinkItem[];
    }[];
  };
};

export const SERVICES = servicesData as Service[];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
