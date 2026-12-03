/**
 * Shapes shared by the JSON content in src/content, and a tiny template helper.
 * Components take these shapes so the same component can render any page's copy.
 */

/** A link written in JSON. `plain` renders an <a> instead of a Next <Link> (feeds, files). */
export type LinkItem = { label: string; href: string; external?: boolean; plain?: boolean };

/** A heading with an italic accent: "{text} {accent}{after}". `break` puts the accent on a new line. */
export type Title = { text: string; accent?: string; after?: string; break?: boolean };

/** Prose with inline links: a plain string, or strings mixed with links. */
export type Rich = string | (string | LinkItem)[];

/** A label and body pair, the most common card shape. */
export type Card = { title: string; body: string; icon?: string };

export type Faq = { question: string; answer: string };

export type CtaCopy = { title: Title; body: string; label: string; href?: string };

/** Fills "{name}" placeholders from any object's string and number values. Unknown keys are left as is. */
export function fill(template: string, values: object) {
  const v = values as Record<string, unknown>;
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (typeof v[k] === "string" || typeof v[k] === "number" ? String(v[k]) : m));
}

/** Plain text of a Rich value, for metadata and schema. */
export function richText(r: Rich) {
  return typeof r === "string" ? r : r.map((p) => (typeof p === "string" ? p : p.label)).join("");
}

/** fill() for Rich values: fills placeholders in text, link labels, and link hrefs. */
export function fillRich(r: Rich, values: object): Rich {
  if (typeof r === "string") return fill(r, values);
  return r.map((p) => (typeof p === "string" ? fill(p, values) : { ...p, label: fill(p.label, values), href: fill(p.href, values) }));
}
