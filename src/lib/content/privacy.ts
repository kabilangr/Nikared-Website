/**
 * Privacy policies for products that have no website of their own, served at
 * /products/<slug>/privacy. Products with their own site link to the policy
 * there instead (see `privacy` in products.json).
 *
 * The text lives in src/content/privacy-policies.json and mirrors the policy
 * shipped with each app (Alavi: docs/privacy-policy.html, Puttagam:
 * store/privacy-policy.md and the in-app screen). Change both together.
 */

import policiesData from "@/content/privacy-policies.json";
import type { Rich } from "./text";

/** One block of legal text. Text may hold links (Rich) and {placeholders} filled from site.json. */
export type PolicyBlock =
  | { type: "p"; text: Rich }
  | { type: "ul"; items: Rich[] }
  | { type: "table"; head: [string, string]; rows: [string, string][] }
  /** The list of every product's privacy policy link. */
  | { type: "product-policies" };

export type PolicySection = { heading: string; blocks: PolicyBlock[] };

export type HostedPolicy = {
  slug: string;
  /** App name and package id as shown on the store. */
  app: string;
  effective: string;
  summary: string;
  sections: PolicySection[];
};

export const PRIVACY_POLICIES = policiesData as unknown as HostedPolicy[];

export function getPolicy(slug: string) {
  return PRIVACY_POLICIES.find((p) => p.slug === slug);
}
