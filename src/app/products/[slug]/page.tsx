import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, CtaCard, PostCard, SectionHeading, trail } from "@/components/PageBits";
import { ContentLink } from "@/components/Text";
import { fill } from "@/lib/content/text";
import ui from "@/content/ui.json";
import copy from "@/content/pages/product-detail.json";
import productsPage from "@/content/pages/products.json";
import { PhoneShot, PlatformList, PrivacyLink, ProductMark, ProductVisual } from "@/components/ProductBits";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/structured-data";
import { PRODUCTS, getProduct, productHost, productLink } from "@/lib/content/products";
import { getPost } from "@/lib/content/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  const image = { ...copy.ogImage, url: fill(copy.ogImage.url, p), alt: fill(copy.ogImage.alt, p) };
  return pageMetadata({ title: fill(copy.metaTitle, p), description: p.description, path: `/products/${p.slug}`, image });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const crumbs = trail({ name: productsPage.meta.title, path: productsPage.meta.path }, { name: p.name, path: `/products/${p.slug}` });
  const others = PRODUCTS.filter((o) => o.slug !== p.slug);
  const posts = (p.posts ?? []).map(getPost).filter((post) => post !== undefined);
  const host = productHost(p);
  const link = productLink(p);

  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd data={[softwareApplicationSchema(p), breadcrumbSchema(crumbs)]} />
      <Header />

      <section className="container subpage-hero" style={{ ["--product-accent" as string]: p.accent }}>
        <Breadcrumbs crumbs={crumbs} />

        <div className="product-hero">
          <div>
            <ProductMark product={p} size={64} priority />
            <h1 className="display-lg mb-8 page-title product-hero-title">{p.tagline}</h1>
            {p.intro.map((para) => (
              <p key={para.slice(0, 24)} className="body-md mb-4 product-hero-copy">{para}</p>
            ))}
            <div className="flex gap-4 flex-wrap mt-8 product-actions">
              {link ? (
                <a href={link.href} target="_blank" rel="noopener" className="btn-primary label-md" style={{ textDecoration: "none" }}>{link.label} ↗</a>
              ) : (
                <ContentLink link={ui.product.earlyAccess} className="btn-primary label-md" style={{ textDecoration: "none" }} />
              )}
              <ContentLink link={copy.allProducts} className="btn-secondary label-md" style={{ textDecoration: "none" }} />
            </div>
          </div>
          <ProductVisual product={p} priority />
        </div>

        <ScrollReveal>
          <div className="py-20">
            <SectionHeading title={copy.featuresTitle} />
            <div className="work-grid">
              {p.features.map((f) => (
                <div key={f.title} className="kinetic-card-low hoverable" style={{ padding: "1.75rem" }}>
                  <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2rem" }}>{f.icon}</span>
                  <h3 className="card-title">{f.title}</h3>
                  <p className="body-md" style={{ fontSize: "0.9375rem" }}>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="product-split pb-20">
            <div className="kinetic-card-low">
              <h2 className="label-sm text-primary mb-4">{copy.audienceTitle}</h2>
              <ul className="service-deliverables">
                {p.audience.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
            <div className="kinetic-card-low">
              <h2 className="label-sm text-primary mb-4">{copy.availabilityTitle}</h2>
              <PlatformList product={p} />
              <p className="body-md" style={{ marginTop: "1.25rem", fontSize: "0.9375rem" }}>{p.pricing}</p>
              <p className="label-sm" style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", marginTop: "0.75rem" }}>
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener" className="tech-link">{fill(copy.plansOn, { host: host ?? "" })}</a>
                )}
                <PrivacyLink product={p} />
              </p>
            </div>
          </div>
        </ScrollReveal>

        {p.gallery.length > 0 && (
          <ScrollReveal>
            <div className={`product-gallery pb-20${p.hero.kind === "phone" ? " is-phones" : ""}`}>
              {p.gallery.map((g) =>
                p.hero.kind === "phone" ? (
                  <PhoneShot key={g.src} {...g} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={g.src} className="product-illustration" src={g.src} alt={g.alt} width={g.width} height={g.height} loading="lazy" />
                ),
              )}
            </div>
          </ScrollReveal>
        )}

        <ScrollReveal>
          <div className="kinetic-card tech-accent">
            <h2 className="label-md text-primary card-heading-lg mb-8" style={{ fontSize: "2rem" }}>{copy.engineeringTitle}</h2>
            <div className="card-grid-3">
              {p.engineering.map((e) => (
                <div key={e.title}>
                  <h3 className="card-title">{e.title}</h3>
                  <p className="body-md">{e.body}</p>
                </div>
              ))}
            </div>
            <p className="label-sm text-primary" style={{ marginTop: "2.5rem", marginBottom: "1rem" }}>{copy.stackTitle}</p>
            <ul className="chip-list">
              {p.stack.map((t) => <li key={t} className="label-sm ghost-border">{t}</li>)}
            </ul>
            <ContentLink link={copy.clientLink} className="tech-link label-md" style={{ display: "inline-block", marginTop: "2rem" }} />
          </div>
        </ScrollReveal>

        {posts.length > 0 && (
          <ScrollReveal>
            <div style={{ marginTop: "var(--spacing-20)" }}>
              <SectionHeading title={copy.postsTitle} />
              <div className="card-grid-3">
                {posts.map((post) => <PostCard key={post.slug} post={post} />)}
              </div>
            </div>
          </ScrollReveal>
        )}

        {others.length > 0 && (
          <ScrollReveal>
            <div style={{ marginTop: "var(--spacing-20)" }}>
              <h2 className="label-sm text-primary mb-4">{copy.othersTitle}</h2>
              <div className="card-grid-2">
                {others.map((o) => (
                  <Link key={o.slug} href={`/products/${o.slug}`} className="kinetic-card-low hoverable link-card">
                    <ProductMark product={o} size={48} />
                    <p className="body-md" style={{ marginTop: "1rem" }}>{o.summary}</p>
                    <span className="tech-link label-md">{fill(ui.product.aboutLink, { name: o.name })}</span>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        <CtaCard cta={copy.cta} />
      </section>

      <Footer />
    </main>
  );
}
