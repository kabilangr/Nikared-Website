import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { CtaCard, FaqList, PageHero, SectionHeading, trail } from "@/components/PageBits";
import { pageMetadata } from "@/lib/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  professionalServiceSchema,
} from "@/lib/structured-data";
import { SERVICES } from "@/lib/content/services";
import { fill } from "@/lib/content/text";
import copy from "@/content/pages/services.json";

export const metadata = pageMetadata(copy.meta);

const crumbs = trail({ name: copy.meta.title, path: copy.meta.path });

export default function Services() {
  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd
        data={[
          professionalServiceSchema(),
          itemListSchema(SERVICES.map((s) => ({ name: s.name, path: `/services/${s.slug}` }))),
          faqSchema(copy.faqs),
          breadcrumbSchema(crumbs),
        ]}
      />
      <Header />

      <section className="container subpage-hero">
        <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} intro={copy.hero.intro} crumbs={crumbs} />

        <div className="flex-col gap-12">
          {SERVICES.map((s, i) => (
            <ScrollReveal key={s.slug}>
              <article className={`${i % 2 === 0 ? "kinetic-card tech-accent" : "kinetic-card-low"} hoverable service-row`}>
                <div className="service-row-main">
                  <div className="flex items-center gap-4 mb-8">
                    <span aria-hidden="true" className="material-symbols-outlined text-primary service-icon" style={{ fontSize: "3rem" }}>{s.icon}</span>
                    <span aria-hidden="true" className="label-md service-number" style={{ fontSize: "4rem", color: "var(--ghost-number)", lineHeight: 1 }}>{s.number}</span>
                  </div>
                  <h2 className="label-md text-primary mb-4 card-heading-lg" style={{ fontSize: "2rem" }}>
                    <Link href={`/services/${s.slug}`} style={{ color: "inherit", textDecoration: "none" }}>{s.name}</Link>
                  </h2>
                  <p className="body-md mb-4" style={{ fontSize: "1.0625rem" }}>{s.description}</p>
                  <p className="audience-note" style={{ marginTop: 0, marginBottom: "2rem" }}>{s.audience}</p>
                  <Link href={`/services/${s.slug}`} className="btn-secondary label-md" style={{ textDecoration: "none" }}>{fill(copy.explore, { name: s.shortName })}</Link>
                </div>
                <div className="service-row-side">
                  <p className="label-sm mb-4">{copy.deliverablesLabel}</p>
                  <ul className="service-deliverables">
                    {s.deliverables.map((d) => <li key={d.title}>{d.title}</li>)}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="py-20">
            <SectionHeading title={copy.steps.title} />
            <div className="work-grid">
              {copy.steps.items.map((step, i) => (
                <div key={step.title} className="kinetic-card-low hoverable" style={{ padding: "2rem" }}>
                  <p className="label-sm mb-4">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="card-title">{step.title}</h3>
                  <p className="body-md" style={{ fontSize: "0.9375rem" }}>{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="pb-20">
            <SectionHeading title={copy.faqTitle} />
            <FaqList faqs={copy.faqs} />
          </div>
        </ScrollReveal>

        <CtaCard />
      </section>

      <Footer />
    </main>
  );
}
