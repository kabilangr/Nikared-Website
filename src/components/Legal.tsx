import Header from "./Header";
import Footer from "./Footer";
import JsonLd from "./JsonLd";
import { LegalHeader, trail } from "./PageBits";
import { RichText } from "./Text";
import { breadcrumbSchema } from "@/lib/structured-data";
import { SITE } from "@/lib/site";
import type { Title } from "@/lib/content/text";
import { PrivacyLink } from "./ProductBits";
import { PRODUCTS } from "@/lib/content/products";
import type { PolicyBlock, PolicySection } from "@/lib/content/privacy";
import { fillRich } from "@/lib/content/text";

const H2 = { color: "var(--text-strong)", fontSize: "1.375rem", textTransform: "none" } as const;
const CELL = { verticalAlign: "top", padding: "0.75rem 0.5rem", borderBottom: "1px solid var(--ghost-border)" } as const;

type Values = Record<string, string | number>;

function Block({ block, values }: { block: PolicyBlock; values: Values }) {
  switch (block.type) {
    case "p":
      return <p><RichText value={fillRich(block.text, values)} /></p>;
    case "ul":
      return (
        <ul className="service-deliverables">
          {block.items.map((item, i) => <li key={i}><RichText value={fillRich(item, values)} /></li>)}
        </ul>
      );
    case "product-policies":
      return (
        <ul className="service-deliverables">
          {PRODUCTS.map((p) => <li key={p.slug}><PrivacyLink product={p} /></li>)}
        </ul>
      );
    case "table":
      return (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9375rem" }}>
            <thead>
              <tr>
                {block.head.map((h) => (
                  <th key={h} className="label-sm" style={{ ...CELL, textAlign: "left" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([a, b]) => (
                <tr key={a}>
                  <td style={{ ...CELL, fontWeight: 600, color: "var(--text-strong)", minWidth: "11rem" }}>{a}</td>
                  <td style={CELL}>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

/** Headed sections of legal text, used by the site and product policies and the terms. */
export function LegalSections({ sections, values = {} }: { sections: PolicySection[]; values?: Values }) {
  return (
    <>
      {sections.map((s) => (
        <div key={s.heading} className="flex-col gap-4">
          <h2 className="label-md" style={H2}>{s.heading}</h2>
          {s.blocks.map((b, i) => <Block key={i} block={b} values={values} />)}
        </div>
      ))}
    </>
  );
}

/** Loose blocks with no heading, such as an opening paragraph. */
export function LegalBlocks({ blocks, values = {} }: { blocks: PolicyBlock[]; values?: Values }) {
  return <>{blocks.map((b, i) => <Block key={i} block={b} values={values} />)}</>;
}

/** Placeholders every legal text can use, filled from site.json. */
export const SITE_VALUES = {
  legalName: SITE.legalName,
  siteUrl: SITE.url,
  locality: SITE.locality,
  region: SITE.region,
  country: SITE.country,
  email: SITE.email,
  supportEmail: SITE.supportEmail,
};

export type LegalCopy = {
  meta: { title: string; path: string };
  title: Title;
  updated: string;
  intro: PolicyBlock[];
  sections: PolicySection[];
};

/** A whole legal page (privacy policy, terms) rendered from its JSON. */
export function LegalPage({ copy }: { copy: LegalCopy }) {
  return (
    <main style={{ paddingBottom: "100px", minHeight: "100vh" }}>
      <JsonLd data={breadcrumbSchema(trail({ name: copy.meta.title, path: copy.meta.path }))} />
      <Header />

      <section className="container subpage-hero" style={{ maxWidth: "820px" }}>
        <LegalHeader title={copy.title} updated={copy.updated} />
        <div className="flex-col gap-8 body-md" style={{ fontSize: "1.0625rem" }}>
          <LegalBlocks blocks={copy.intro} values={SITE_VALUES} />
          <LegalSections sections={copy.sections} values={SITE_VALUES} />
        </div>
      </section>

      <Footer />
    </main>
  );
}
