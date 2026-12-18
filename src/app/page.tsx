import type { Metadata } from "next";
import Link from "next/link";
import NeuralCanvas from "@/components/NeuralCanvas";
import UplinkForm from "@/components/UplinkForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/structured-data";
import { FaqList, PostCard } from "@/components/PageBits";
import { ContentLink, TitleText } from "@/components/Text";
import { getAllPosts } from "@/lib/content/blog";
import { ProductMark } from "@/components/ProductBits";
import { PRODUCTS } from "@/lib/content/products";
import { SITE } from "@/lib/site";
import { fill } from "@/lib/content/text";
import ui from "@/content/ui.json";
import copy from "@/content/pages/home.json";

/** Title, description and social tags come from the layout; only the canonical is page-specific. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

const H2_LG = { fontSize: "2.75rem" } as const;
const CARD_H3 = { fontSize: "2rem" } as const;
const POINT_H3 = { color: "var(--text-strong)", fontSize: "1.0625rem", textTransform: "none" } as const;

export default function Home() {
  const { hero, products, disciplines, industries, overview, blog, contact } = copy;
  const [ops, edge, xr, product, ...moreDisciplines] = disciplines.items;

  return (
    <>
      <JsonLd data={faqSchema(copy.faqs)} />
      <NeuralCanvas />
      <Header />

      <main>
        {/* Hero Section */}
        <section className="container py-20 relative hero-section" style={{ minHeight: "85vh", display: "flex", alignItems: "center" }}>
          <div className="hero-text" style={{ zIndex: 10, maxWidth: "60%" }}>
            {/* The chip sits inside the H1 so the heading names what we do, not only the slogan. */}
            <h1 className="display-lg mb-8 hero-display" style={{ fontSize: "4rem" }}>
              <span className="status-chip label-md title-chip">{hero.chip}</span>
              <TitleText title={hero.title} />
            </h1>
            <p className="body-md mb-8 body-lg-text" style={{ fontSize: "1.25rem", maxWidth: "80%" }}>{hero.intro}</p>
            <div className="flex gap-4 hero-actions">
              <ContentLink link={hero.primary} className="btn-primary label-md" style={{ textDecoration: "none" }} />
              <ContentLink link={hero.secondary} className="btn-secondary label-md" style={{ textDecoration: "none" }} />
            </div>
          </div>

          <div
            className="hero-image-right"
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              height: "100%",
              width: "42%",
              zIndex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src="/logo.svg" alt={hero.logoAlt} width={852} height={503} className="mark-signature" style={{ width: "85%", height: "auto" }} />
          </div>
        </section>

        {/* Products */}
        <ScrollReveal>
          <section className="container py-20" aria-labelledby="our-products">
            <div className="flex justify-between items-center flex-wrap gap-4 mb-12">
              <h2 id="our-products" className="display-lg section-heading-lg" style={H2_LG}><TitleText title={products.title} /></h2>
              <ContentLink link={products.all} className="tech-link label-md" />
            </div>
            <div className="card-grid-3">
              {PRODUCTS.map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="kinetic-card-low hoverable link-card">
                  <ProductMark product={p} size={52} />
                  <p className="body-md" style={{ marginTop: "1.25rem", color: "var(--text-strong)", fontWeight: 500 }}>{p.tagline}</p>
                  <p className="body-md" style={{ marginTop: "0.5rem", fontSize: "0.9375rem" }}>{p.summary}</p>
                  <span className="tech-link label-md">{fill(ui.product.aboutLink, { name: p.name })}</span>
                </Link>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Services */}
        <ScrollReveal>
          <section id="services" className="container py-20">
            <h2 className="display-lg mb-12"><TitleText title={disciplines.title} /></h2>
            <div className="flex-col gap-12">

              <div className="kinetic-card tech-accent electric-glow hoverable grid-asymmetric-left">
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <span aria-hidden="true" className="material-symbols-outlined text-primary" style={{ fontSize: "3rem" }}>{ops.icon}</span>
                  </div>
                  <h3 className="label-md text-primary mb-4 card-heading-lg" style={CARD_H3}>{ops.title}</h3>
                  <p className="body-md mb-8" style={{ maxWidth: "90%" }}>{ops.body}</p>
                  <ContentLink link={ops.link} className="tech-link label-md" style={{ textDecoration: "none" }} />
                </div>
                <div className="flex-col gap-4 align-right align-end-desktop" style={{ textAlign: "right" }}>
                  {ops.tags?.map((t) => (
                    <span key={t} className="label-sm ghost-border" style={{ padding: "0.5rem 1rem" }}>{t}</span>
                  ))}
                </div>
                <div aria-hidden="true" className="label-md service-number" style={{ fontSize: "4rem", color: "var(--ghost-number)", textAlign: "right", zIndex: 5, position: "relative" }}>{ops.number}</div>
              </div>

              <div className="kinetic-card-low hoverable grid-asymmetric-right" style={{ position: "relative", zIndex: 10 }}>
                <div aria-hidden="true" className="label-md service-number" style={{ fontSize: "4rem", color: "var(--ghost-number)", zIndex: 5, position: "relative" }}>{edge.number}</div>
                <div className="align-end-desktop" style={{ textAlign: "right", position: "relative", zIndex: 10 }}>
                  <div className="flex justify-between items-start mb-8" style={{ flexDirection: "row-reverse" }}>
                    <span aria-hidden="true" className="material-symbols-outlined text-primary" style={{ fontSize: "3rem" }}>{edge.icon}</span>
                  </div>
                  <h3 className="label-md text-primary mb-4 card-heading-lg" style={CARD_H3}>{edge.title}</h3>
                  <p className="body-md mb-8" style={{ maxWidth: "90%", marginLeft: "auto", color: "var(--text-strong)", fontWeight: 500 }}>{edge.body}</p>
                  <ContentLink link={edge.link} className="tech-link label-md" style={{ textDecoration: "none", color: "var(--secondary)", fontWeight: 700 }} />
                </div>
              </div>

              <div className="flex gap-12 service-flex-row" style={{ alignItems: "stretch", position: "relative", zIndex: 10 }}>
                <div className="kinetic-card tech-accent hoverable flex-col" style={{ flex: 1, position: "relative", zIndex: 10 }}>
                  <div className="flex justify-between items-start" style={{ marginBottom: "2rem" }}>
                    <span aria-hidden="true" className="material-symbols-outlined text-primary" style={{ fontSize: "3rem" }}>{xr.icon}</span>
                    <span aria-hidden="true" className="label-md service-number" style={{ fontSize: "2.5rem", color: "var(--ghost-number)", lineHeight: 1 }}>{xr.number}</span>
                  </div>
                  <h3 className="label-md text-primary mb-4 card-heading-lg" style={CARD_H3}>{xr.title}</h3>
                  <p className="body-md" style={{ color: "var(--text-strong)", fontWeight: 500 }}>{xr.body}</p>
                  <ContentLink link={xr.link} className="tech-link label-md" style={{ textDecoration: "none", marginTop: "1.5rem" }} />
                </div>
                <div className="kinetic-card-low hoverable flex-col" style={{ flex: 1.5, position: "relative", overflow: "hidden" }}>
                  <div style={{ zIndex: 10, position: "relative" }}>
                    <div className="flex justify-between items-start" style={{ marginBottom: "2rem" }}>
                      <span aria-hidden="true" className="material-symbols-outlined text-primary" style={{ fontSize: "3rem" }}>{product.icon}</span>
                      <span aria-hidden="true" className="label-md service-number" style={{ fontSize: "2.5rem", color: "var(--ghost-number)", lineHeight: 1 }}>{product.number}</span>
                    </div>
                    <h3 className="label-md text-primary mb-4 card-heading-lg" style={CARD_H3}>{product.title}</h3>
                    <p className="body-md" style={{ color: "var(--text-strong)", fontWeight: 500 }}>{product.body}</p>
                    <ContentLink link={product.link} className="tech-link label-md" style={{ textDecoration: "none", marginTop: "1.5rem", display: "inline-block" }} />
                  </div>
                  <div
                    aria-hidden
                    style={{
                      position: "absolute",
                      right: 0,
                      bottom: 0,
                      height: "100%",
                      width: "60%",
                      background: "radial-gradient(circle at 70% 60%, var(--wash-a), transparent 65%), radial-gradient(circle at 90% 90%, var(--wash-b), transparent 60%)",
                    }}
                  />
                </div>
              </div>

              {moreDisciplines.length > 0 && (
                <div className="work-grid industries-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-12)" }}>
                  {moreDisciplines.map((d) => (
                    <div key={d.title} className="kinetic-card-low hoverable flex-col">
                      <div className="flex justify-between items-start mb-8">
                        <span aria-hidden="true" className="material-symbols-outlined text-primary" style={{ fontSize: "2.5rem" }}>{d.icon}</span>
                        <span aria-hidden="true" className="label-md service-number" style={{ fontSize: "2.5rem", color: "var(--ghost-number)", lineHeight: 1 }}>{d.number}</span>
                      </div>
                      <h3 className="label-md text-primary mb-4" style={{ fontSize: "1.5rem" }}>{d.title}</h3>
                      <p className="body-md" style={{ color: "var(--text-strong)", fontWeight: 500 }}>{d.body}</p>
                      <ContentLink link={d.link} className="tech-link label-md" style={{ textDecoration: "none", marginTop: "auto", paddingTop: "1.5rem" }} />
                    </div>
                  ))}
                </div>
              )}

            </div>
          </section>
        </ScrollReveal>

        {/* Industries We Transform */}
        <ScrollReveal>
          <section className="container py-20">
            <h2 className="display-lg mb-12 section-heading-lg" style={H2_LG}><TitleText title={industries.title} /></h2>
            <div className="work-grid industries-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              {industries.items.map((industry) => (
                <Link key={industry.title} href={industry.href} className="kinetic-card hoverable link-card" style={{ padding: "2rem" }}>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2.5rem" }}>{industry.icon}</span>
                  <h3 className="label-md mb-4" style={{ fontSize: "1.25rem", color: "var(--text-strong)", textTransform: "none" }}>{industry.title}</h3>
                  <p className="body-md" style={{ fontSize: "0.9375rem" }}>{industry.body}</p>
                </Link>
              ))}
            </div>
            <ContentLink link={industries.all} className="tech-link label-md" style={{ display: "inline-block", marginTop: "2rem" }} />
          </section>
        </ScrollReveal>

        {/* Overview: SEO-rich narrative */}
        <ScrollReveal>
          <section className="container py-20">
            <div className="grid-asymmetric-left" style={{ gap: "3rem", alignItems: "start" }}>
              <div>
                <div className="who-label text-primary" style={{ letterSpacing: "0.1em" }}>{overview.eyebrow}</div>
                <h2 className="display-lg mb-8 section-heading-lg" style={{ fontSize: "2.75rem", lineHeight: 1.1 }}>
                  <TitleText title={overview.title} />
                </h2>
                {overview.paragraphs.map((para, i) => (
                  <p key={i} className={`body-md${i < overview.paragraphs.length - 1 ? " mb-4" : ""}`} style={{ fontSize: "1.0625rem", maxWidth: "68ch" }}>{para}</p>
                ))}
              </div>
              <div className="flex-col gap-4">
                {overview.points.map((pt) => (
                  <div key={pt.title} className="kinetic-card-low hoverable" style={{ padding: "1.75rem" }}>
                    <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2rem" }}>{pt.icon}</span>
                    <h3 className="label-md mb-2" style={POINT_H3}>{pt.title}</h3>
                    <p className="body-md" style={{ fontSize: "0.9375rem" }}>{pt.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Latest from the blog */}
        <ScrollReveal>
          <section className="container py-20" aria-labelledby="latest-posts">
            <div className="flex justify-between items-center flex-wrap gap-4 mb-12">
              <h2 id="latest-posts" className="display-lg section-heading-lg" style={H2_LG}><TitleText title={blog.title} /></h2>
              <ContentLink link={blog.all} className="tech-link label-md" />
            </div>
            <div className="card-grid-3">
              {getAllPosts().slice(0, blog.count).map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </section>
        </ScrollReveal>

        {/* FAQ */}
        <ScrollReveal>
          <section className="container py-20">
            <h2 className="display-lg mb-12 section-heading-lg" style={H2_LG}><TitleText title={copy.faqTitle} /></h2>
            <FaqList faqs={copy.faqs} />
          </section>
        </ScrollReveal>

        {/* Contact */}
        <ScrollReveal>
          <section id="contact" className="container py-20">
            <div className="kinetic-card tech-accent grid-asymmetric-left contact-card-outer" style={{ padding: "var(--spacing-20)" }}>
              <div>
                <h2 className="display-lg mb-4 section-heading-lg" style={{ fontSize: "3.5rem" }}><TitleText title={contact.title} /></h2>
                <p className="body-md" style={{ maxWidth: "80%" }}>{contact.body}</p>
                <div className="flex gap-12 mt-12 contact-info-row">
                  <address className="body-md" style={{ fontStyle: "normal" }}>
                    <span className="label-sm block mb-2">{contact.locationLabel}</span>
                    {SITE.contact.locationLines.map((line, i) => (
                      <span key={line}>{i > 0 && <br />}{line}</span>
                    ))}
                  </address>
                  <div className="body-md">
                    <span className="label-sm block mb-2">{contact.emailLabel}</span>
                    <a href={`mailto:${SITE.email}`} className="tech-link">{SITE.email}</a>
                  </div>
                </div>

                <UplinkForm />
              </div>

              <div className="contact-right-panel contact-meta" style={{ position: "relative" }}>
                {contact.meta.map((m) => (
                  <div key={m.label} className="contact-meta-item">
                    <p className="label-sm mb-2">{m.label}</p>
                    <p className="label-md" style={{ color: "var(--text-strong)" }}>{fill(m.value, SITE.contact)}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>
      </main>

      <Footer />
    </>
  );
}
