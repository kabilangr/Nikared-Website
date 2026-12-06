import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { CtaCard, PageHero, SectionHeading, trail } from "@/components/PageBits";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, itemListSchema } from "@/lib/structured-data";
import { INDUSTRIES } from "@/lib/content/industries";
import { fill } from "@/lib/content/text";
import copy from "@/content/pages/industries.json";

export const metadata = pageMetadata(copy.meta);

const crumbs = trail({ name: copy.meta.title, path: copy.meta.path });

export default function Industries() {
  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          itemListSchema(INDUSTRIES.map((i) => ({ name: i.name, path: `/industries/${i.slug}` }))),
        ]}
      />
      <Header />

      <section className="container subpage-hero">
        <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} intro={copy.hero.intro} crumbs={crumbs} />

        <div className="card-grid-2">
          {INDUSTRIES.map((ind, i) => (
            <ScrollReveal key={ind.slug} delay={i * 80}>
              <Link href={`/industries/${ind.slug}`} className="kinetic-card hoverable link-card industry-card">
                <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2.75rem" }}>{ind.icon}</span>
                <h2 className="card-title" style={{ fontSize: "1.75rem" }}>{ind.name}</h2>
                <p className="body-md mb-8">{ind.description}</p>
                <ul className="service-deliverables mb-8">
                  {ind.useCases.slice(0, copy.useCaseCount).map((u) => <li key={u.title}>{u.title}</li>)}
                </ul>
                <span className="tech-link label-md">{fill(copy.explore, { name: ind.inSentence })}</span>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="py-20">
            <SectionHeading title={copy.rules.title} />
            <div className="card-grid-3">
              {copy.rules.items.map((r) => (
                <div key={r.title} className="kinetic-card-low" style={{ padding: "2rem" }}>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2.25rem" }}>{r.icon}</span>
                  <h3 className="card-title">{r.title}</h3>
                  <p className="body-md" style={{ fontSize: "0.9375rem" }}>{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <CtaCard cta={copy.cta} />
      </section>

      <Footer />
    </main>
  );
}
