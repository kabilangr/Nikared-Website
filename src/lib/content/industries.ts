/**
 * Industry pages at /industries/<slug>. Each links to the relevant services
 * and blog posts for internal linking. The content lives in
 * src/content/industries.json.
 *
 * Keep claims honest: "measures" are what a project should track, not results
 * we claim to have achieved, and no client names or invented case studies.
 */

import industriesData from "@/content/industries.json";

export type Industry = {
  slug: string;
  icon: string;
  name: string;
  /** Keyword-bearing <title> (about 50 characters before " | Nika Red"). */
  seoTitle: string;
  /** The name as it reads mid-sentence, e.g. "heavy machinery and OEMs". */
  inSentence: string;
  description: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  challenges: { title: string; body: string }[];
  useCases: { title: string; body: string; service: string }[];
  /** Service slugs, in order of relevance. */
  services: string[];
  /** Systems, protocols, and standards a project here typically touches. */
  systems: string[];
  /** A realistic, small first engagement. */
  firstProject: { title: string; summary: string; steps: string[] };
  /** What a project should measure before and after, to prove it worked. */
  measures: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  /** Blog post slugs, most relevant first. */
  posts: string[];
};

export const INDUSTRIES = industriesData as Industry[];

export function getIndustry(slug: string) {
  return INDUSTRIES.find((i) => i.slug === slug);
}
