import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { CtaCard, FaqList, PageHero, PostCard, SectionHeading, trail } from "@/components/PageBits";
import { ContentLink, TitleText } from "@/components/Text";
import { fill } from "@/lib/content/text";
import copy from "@/content/pages/service-detail.json";
import servicesPage from "@/content/pages/services.json";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/structured-data";
import { SERVICES, getService } from "@/lib/content/services";
import { INDUSTRIES } from "@/lib/content/industries";
import { getPostsForService } from "@/lib/content/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.name, seoTitle: s.seoTitle, description: s.description, path: `/services/${s.slug}`, keywords: s.keywords });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const crumbs = trail({ name: servicesPage.meta.title, path: servicesPage.meta.path }, { name: s.name, path: `/services/${s.slug}` });
  const posts = getPostsForService(s.slug).slice(0, copy.postsCount);
  const industries = INDUSTRIES.filter((i) => i.services.includes(s.slug));
  const others = SERVICES.filter((o) => o.slug !== s.slug);

  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd data={[serviceSchema(s), faqSchema(s.faqs), breadcrumbSchema(crumbs)]} />
      <Header />

      <section className="container subpage-hero">
        <PageHero eyebrow={fill(copy.eyebrow, { name: s.name })} eyebrowPrefix={fill(copy.eyebrowPrefix, { number: s.number })} eyebrowInTitle title={{ text: s.headline, accent: s.headlineAccent }} intro={s.intro} crumbs={crumbs}>
          <p className="label-sm audience-note">{s.audience}</p>
          <div className="flex gap-4 mt-8 hero-actions">
            <ContentLink link={copy.primary} className="btn-primary label-md" style={{ textDecoration: "none" }} />
            <ContentLink link={copy.secondary} className="btn-secondary label-md" style={{ textDecoration: "none" }} />
          </div>
        </PageHero>

        {/* Problems */}
        <ScrollReveal>
          <div className="py-20">
            <SectionHeading title={copy.problemsTitle} />
            <div className="card-grid-3">
              {s.problems.map((p) => (
                <div key={p.title} className="kinetic-card-low hoverable" style={{ padding: "2rem" }}>
                  <h3 className="card-title">{p.title}</h3>
                  <p className="body-md">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Deliverables */}
        <ScrollReveal>
          <div className="kinetic-card tech-accent">
            <div className="flex items-center gap-4 mb-8">
              <span aria-hidden="true" className="material-symbols-outlined text-primary" style={{ fontSize: "2.5rem" }}>{s.icon}</span>
              <h2 className="label-md text-primary card-heading-lg" style={{ fontSize: "2rem" }}>{copy.deliverablesTitle}</h2>
            </div>
            <div className="card-grid-2">
              {s.deliverables.map((d) => (
                <div key={d.title}>
                  <h3 className="card-title">{d.title}</h3>
                  <p className="body-md">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Approach */}
        <ScrollReveal>
          <div className="py-20">
            <SectionHeading title={copy.approachTitle} />
            <div className="work-grid">
              {s.approach.map((step, i) => (
                <div key={step.title} className="kinetic-card-low hoverable" style={{ padding: "2rem" }}>
                  <p className="label-sm mb-4">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="card-title">{step.title}</h3>
                  <p className="body-md" style={{ fontSize: "0.9375rem" }}>{step.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Research */}
        {s.research && (
          <ScrollReveal>
            <div className="pb-20">
              <SectionHeading title={s.research.title} />
              <p className="body-md lead-text mb-12">{s.research.intro}</p>
              {s.research.items.map((r) => (
                <article key={r.name} className="kinetic-card tech-accent research-card">
                  <div className="research-head">
                    <img src={r.logo} alt={r.logoAlt} width={72} height={72} className="research-logo" />
                    <div>
                      <h3 className="card-title" style={{ marginBottom: "0.25rem" }}>{r.name}</h3>
                      <p className="label-sm text-primary">{r.kicker}</p>
                    </div>
                  </div>
                  <p className="body-md">{r.body}</p>
                  <dl className="research-facts">
                    {r.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="label-sm">{f.label}</dt>
                        <dd className="research-fact-value">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="flex gap-8 research-links">
                    {r.links.map((l) => (
                      <ContentLink key={l.href} link={l} className="tech-link label-md" />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </ScrollReveal>
        )}

        {/* Stack */}
        <ScrollReveal>
          <div className="pb-20">
            <h2 className="label-sm text-primary mb-4">{copy.stackTitle}</h2>
            <ul className="chip-list">
              {s.stack.map((t) => (
                <li key={t} className="label-sm ghost-border">{t}</li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Industries */}
        {industries.length > 0 && (
          <ScrollReveal>
            <div className="pb-20">
              <SectionHeading title={copy.industriesTitle} />
              <div className="work-grid">
                {industries.map((ind) => (
                  <Link key={ind.slug} href={`/industries/${ind.slug}`} className="kinetic-card-low hoverable link-card">
                    <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2rem" }}>{ind.icon}</span>
                    <h3 className="card-title">{ind.name}</h3>
                    <span className="tech-link label-md">{copy.industryLink}</span>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* FAQ */}
        <ScrollReveal>
          <div className="pb-20">
            <SectionHeading title={copy.faqTitle} />
            <FaqList faqs={s.faqs} />
          </div>
        </ScrollReveal>

        {/* Related posts */}
        {posts.length > 0 && (
          <ScrollReveal>
            <div className="pb-20">
              <SectionHeading title={copy.postsTitle} />
              <div className="card-grid-3">
                {posts.map((p) => <PostCard key={p.slug} post={p} />)}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Other services */}
        <ScrollReveal>
          <div>
            <h2 className="label-sm text-primary mb-4">{copy.othersTitle}</h2>
            <div className="card-grid-2">
              {others.map((o) => (
                <Link key={o.slug} href={`/services/${o.slug}`} className="kinetic-card-low hoverable link-card">
                  <span className="label-sm">{o.number}</span>
                  <h3 className="card-title">{o.name}</h3>
                  <p className="body-md">{o.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <CtaCard cta={{ title: copy.cta.title, body: fill(copy.cta.body, { service: s.inSentence }) }} />
      </section>

      <Footer />
    </main>
  );
}
