import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { CtaCard, PageHero, trail } from "@/components/PageBits";
import { RichText } from "@/components/Text";
import { ProductFeature } from "@/components/ProductBits";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, itemListSchema, softwareApplicationSchema } from "@/lib/structured-data";
import { PRODUCTS } from "@/lib/content/products";
import copy from "@/content/pages/products.json";

export const metadata = pageMetadata(copy.meta);

const crumbs = trail({ name: copy.meta.title, path: copy.meta.path });

export default function Products() {
  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          itemListSchema(PRODUCTS.map((p) => ({ name: p.name, path: `/products/${p.slug}` }))),
          ...PRODUCTS.map(softwareApplicationSchema),
        ]}
      />
      <Header />

      <section className="container subpage-hero">
        <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} intro={copy.hero.intro} crumbs={crumbs} />

        <div className="flex-col gap-12">
          {PRODUCTS.map((p, i) => (
            <ScrollReveal key={p.slug}>
              <ProductFeature product={p} reverse={i % 2 === 1} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="kinetic-card-low" style={{ marginTop: "var(--spacing-20)" }}>
            <p className="label-sm text-primary mb-4">{copy.clients.label}</p>
            <p className="body-md" style={{ fontSize: "1.0625rem", maxWidth: "75ch" }}>
              <RichText value={copy.clients.body} />
            </p>
          </div>
        </ScrollReveal>

        <CtaCard cta={copy.cta} />
      </section>

      <Footer />
    </main>
  );
}
