import Link from "next/link";
import { Fragment } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { CtaCard, Eyebrow, trail } from "@/components/PageBits";
import { ContentLink, RichText, TitleText } from "@/components/Text";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { SITE } from "@/lib/site";
import { PRODUCTS } from "@/lib/content/products";
import { fill, type Rich } from "@/lib/content/text";
import ui from "@/content/ui.json";
import copy from "@/content/pages/about.json";

export const metadata = pageMetadata(copy.meta);

const SECTION_H2 = { fontSize: "2.75rem", lineHeight: 1.1 } as const;
const LABEL_H3 = { fontSize: "1.25rem", color: "var(--text-strong)", textTransform: "none" } as const;

function SectionIntro({ eyebrow, title }: { eyebrow: string; title: { text: string; accent?: string; after?: string } }) {
  return (
    <>
      <div className="label-sm text-primary mb-4" style={{ letterSpacing: "0.1em" }}>{eyebrow}</div>
      <h2 className="display-lg section-heading-lg" style={SECTION_H2}><TitleText title={title} /></h2>
    </>
  );
}

export default function About() {
  const { hero, mission, capabilities, products, principles, steps, audience } = copy;
  const { engineering, hardware, disciplines } = capabilities;

  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd data={breadcrumbSchema(trail({ name: copy.meta.title, path: copy.meta.path }))} />
      <Header />

      {/* Hero Section */}
      <section className="container relative about-hero subpage-hero" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
        <div className="hero-text" style={{ zIndex: 10, maxWidth: "60%" }}>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="display-lg mb-8"><TitleText title={hero.title} /></h1>
          <p className="body-md mb-8 hero-intro-text" style={{ fontSize: "1.25rem", maxWidth: "80%", borderLeft: "4px solid var(--primary)", paddingLeft: "1rem" }}>
            {hero.intro}
          </p>
        </div>

        <div
          className="hero-image-right light-leak"
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            height: "100%",
            width: "45%",
            zIndex: 1,
            maskImage: "linear-gradient(to left, black, transparent)",
            WebkitMaskImage: "linear-gradient(to left, black, transparent)",
          }}
        >
          <img src={hero.image.src} alt={hero.image.alt} className="img-monochrome" />
        </div>
      </section>

      {/* Mission Statement */}
      <ScrollReveal>
        <section className="container py-20" style={{ marginTop: "5rem", background: "var(--surface-container-low)", maxWidth: "100%" }}>
          <div className="container" style={{ maxWidth: "1000px" }}>
            <div className="label-sm text-primary mb-8" style={{ letterSpacing: "0.2em", fontWeight: 700 }}>{mission.eyebrow}</div>
            <h2 className="display-lg mission-heading" style={{ fontSize: "3.5rem", lineHeight: 1.15 }}>
              <TitleText title={mission.title} accentStyle={{ WebkitTextStroke: "1px var(--primary)", color: "transparent" }} />
            </h2>
            <p className="body-md" style={{ fontSize: "1.125rem", maxWidth: "70ch", marginTop: "2.5rem" }}>{mission.body}</p>
          </div>
        </section>
      </ScrollReveal>

      {/* Capability Cards */}
      <ScrollReveal>
        <section className="container py-20">
          <div className="grid-asymmetric-left" style={{ gap: "1.5rem", alignItems: "stretch" }}>

            <div className="kinetic-card hoverable capability-card" style={{ minHeight: "400px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div className="flex justify-between items-start mb-12">
                  <h3 className="display-lg section-heading-lg" style={{ fontSize: "2.75rem" }}>{engineering.title}</h3>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary" style={{ fontSize: "3rem" }}>{engineering.icon}</span>
                </div>
                <p className="body-md">{engineering.body}</p>
              </div>
              <div className="flex gap-12 mt-12" style={{ flexWrap: "wrap" }}>
                {engineering.facts.map((f) => (
                  <div key={f.label}>
                    <p className="label-sm">{f.label}</p>
                    <p className="label-md" style={{ color: "var(--text-strong)" }}>{fill(f.value, { foundingDate: SITE.foundingDate, companyName: SITE.companyName })}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="kinetic-card hoverable capability-card" style={{ backgroundColor: "var(--primary)", minHeight: "400px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div className="flex justify-between items-start mb-12">
                  <h3 className="display-lg" style={{ fontSize: "2.25rem", color: "var(--surface)", textShadow: "none" }}>{hardware.title}</h3>
                  <span aria-hidden="true" className="material-symbols-outlined" style={{ fontSize: "3rem", color: "var(--surface)" }}>{hardware.icon}</span>
                </div>
                <p className="body-md" style={{ color: "var(--surface)", fontWeight: 500 }}>{hardware.body}</p>
              </div>
              <div className="mt-12" style={{ borderTop: "1px solid rgba(0,0,0,0.2)", paddingTop: "1rem" }}>
                <p className="label-sm" style={{ color: "var(--surface)" }}>{hardware.footer}</p>
              </div>
            </div>
          </div>

          {/* Discipline Overview */}
          <div className="grid-asymmetric-right" style={{ gap: "1.5rem", marginTop: "1.5rem" }}>
            <div className="kinetic-card-low hoverable">
              <p className="display-lg" style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>{disciplines.count}</p>
              <p className="label-sm">{disciplines.label}</p>
              <p className="body-md mt-8" style={{ fontSize: "0.9rem" }}>
                {disciplines.links.map((l, i) => (
                  <Fragment key={l.href}>
                    {i > 0 && disciplines.separator}
                    <ContentLink link={l} />
                  </Fragment>
                ))}
              </p>
            </div>
            <div className="kinetic-card-low flex items-center justify-between hoverable">
              <p className="body-md" style={{ maxWidth: "60%" }}>{disciplines.body}</p>
              <span aria-hidden="true" className="material-symbols-outlined" style={{ fontSize: "4rem", color: "var(--ghost-icon)" }}>{disciplines.icon}</span>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Our own products */}
      <ScrollReveal>
        <section className="container py-20">
          <div className="mb-12">
            <SectionIntro eyebrow={products.eyebrow} title={products.title} />
            <p className="body-md" style={{ maxWidth: "70ch", marginTop: "1.5rem" }}>{products.intro}</p>
          </div>
          <div className="card-grid-3">
            {PRODUCTS.map((p) => (
              <div key={p.slug} className="kinetic-card tech-accent hoverable" style={{ display: "flex", flexDirection: "column" }}>
                <p className="label-sm mb-4">{p.studio.kind}</p>
                <h3 className="display-lg mb-8" style={{ fontSize: "2.5rem" }}>{p.name}</h3>
                <p className="body-md mb-8">{p.studio.body}</p>
                <ul className="service-deliverables mb-8">
                  {p.studio.facts.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <p className="label-md" style={{ marginTop: "auto", display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                  <Link href={`/products/${p.slug}`} className="tech-link">{fill(ui.product.aboutLink, { name: p.name })}</Link>
                  {p.studio.post && <Link href={p.studio.post} className="tech-link">{products.postLink}</Link>}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Principles */}
      <ScrollReveal>
        <section className="container py-20">
          <div className="mb-12">
            <SectionIntro eyebrow={principles.eyebrow} title={principles.title} />
          </div>
          <div className="work-grid">
            {principles.items.map((p) => (
              <div key={p.title} className="kinetic-card-low hoverable" style={{ padding: "2rem" }}>
                <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2.5rem" }}>{p.icon}</span>
                <h3 className="label-md mb-4" style={LABEL_H3}>{p.title}</h3>
                <p className="body-md" style={{ fontSize: "0.9375rem" }}>{p.body}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* How an engagement works */}
      <ScrollReveal>
        <section className="container py-20">
          <div className="mb-12">
            <SectionIntro eyebrow={steps.eyebrow} title={steps.title} />
          </div>
          <div className="work-grid">
            {steps.items.map((s, i) => (
              <div key={s.title} className="kinetic-card-low" style={{ padding: "2rem" }}>
                <p className="display-lg" style={{ fontSize: "2.25rem", color: "var(--ghost-number)", marginBottom: "1rem" }}>{String(i + 1).padStart(2, "0")}</p>
                <h3 className="label-md mb-4" style={LABEL_H3}>{s.title}</h3>
                <p className="body-md" style={{ fontSize: "0.9375rem" }}>{s.body}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Who we serve */}
      <ScrollReveal>
        <section className="container py-20">
          <div className="grid-asymmetric-right" style={{ gap: "3rem", alignItems: "center" }}>
            <div className="kinetic-card tech-accent" style={{ padding: "2.5rem" }}>
              <h3 className="label-md text-primary mb-6" style={{ fontSize: "1.5rem" }}>{audience.heading}</h3>
              <ul className="service-deliverables">
                {(audience.items as Rich[]).map((item, i) => <li key={i}><RichText value={item} /></li>)}
              </ul>
            </div>
            <div>
              <h2 className="display-lg mb-8 section-heading-lg" style={{ fontSize: "2.5rem", lineHeight: 1.1 }}>
                <TitleText title={audience.title} />
              </h2>
              {audience.paragraphs.map((para, i) => (
                <p key={i} className={i === 0 ? "body-md mb-4" : "body-md"} style={i === 0 ? { fontSize: "1.0625rem" } : undefined}>{para}</p>
              ))}
              <ContentLink link={audience.link} className="tech-link label-md" style={{ textDecoration: "none", display: "inline-block", marginTop: "2rem" }} />
            </div>
          </div>
        </section>
      </ScrollReveal>

      <section className="container">
        <CtaCard cta={copy.cta} />
      </section>

      <Footer />
    </main>
  );
}
