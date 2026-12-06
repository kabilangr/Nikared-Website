import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { CtaCard, FaqList, PageHero, PostCard, SectionHeading, trail } from "@/components/PageBits";
import { fill } from "@/lib/content/text";
import copy from "@/content/pages/industry-detail.json";
import industriesPage from "@/content/pages/industries.json";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { INDUSTRIES, getIndustry } from "@/lib/content/industries";
import { getService } from "@/lib/content/services";
import { getPost } from "@/lib/content/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMetadata({ title: ind.name, seoTitle: ind.seoTitle, description: ind.description, path: `/industries/${ind.slug}` });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const ind = getIndustry(slug);
  if (!ind) notFound();

  const crumbs = trail({ name: industriesPage.meta.title, path: industriesPage.meta.path }, { name: ind.name, path: `/industries/${ind.slug}` });
  const services = ind.services.map(getService).filter((s) => s !== undefined);
  const posts = ind.posts.map(getPost).filter((p) => p !== undefined).slice(0, copy.postsCount);

  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(ind.faqs)]} />
      <Header />

      <section className="container subpage-hero">
        <PageHero eyebrow={ind.name} eyebrowInTitle title={{ text: ind.headline, accent: ind.headlineAccent }} intro={ind.intro} crumbs={crumbs} />

        <ScrollReveal>
          <div className="py-20" style={{ paddingTop: 0 }}>
            <SectionHeading title={copy.challengesTitle} />
            <div className="work-grid">
              {ind.challenges.map((c) => (
                <div key={c.title} className="kinetic-card-low hoverable" style={{ padding: "2rem" }}>
                  <h3 className="card-title">{c.title}</h3>
                  <p className="body-md" style={{ fontSize: "0.9375rem" }}>{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="kinetic-card tech-accent">
            <h2 className="label-md text-primary card-heading-lg mb-8" style={{ fontSize: "2rem" }}>{fill(copy.useCasesTitle, { name: ind.inSentence })}</h2>
            <div className="card-grid-2">
              {ind.useCases.map((u) => {
                const svc = getService(u.service);
                return (
                  <div key={u.title}>
                    <h3 className="card-title">{u.title}</h3>
                    <p className="body-md mb-4">{u.body}</p>
                    {svc && <Link href={`/services/${svc.slug}`} className="tech-link label-sm">{svc.shortName} →</Link>}
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="py-20">
            <div className="grid-asymmetric-right" style={{ gap: "3rem", alignItems: "start" }}>
              <div>
                <p className="label-sm text-primary mb-4">{copy.startEyebrow}</p>
                <h2 className="display-lg mb-8 section-heading-lg" style={{ fontSize: "2.25rem", lineHeight: 1.15 }}>{ind.firstProject.title}</h2>
                <p className="body-md mb-8">{ind.firstProject.summary}</p>
                <p className="label-sm mb-4">{copy.systemsLabel}</p>
                <ul className="chip-list" aria-label={copy.systemsAria}>
                  {ind.systems.map((t) => <li key={t} className="label-sm ghost-border">{t}</li>)}
                </ul>
              </div>
              <ol className="industry-steps">
                {ind.firstProject.steps.map((step, i) => (
                  <li key={step} className="kinetic-card-low">
                    <span className="industry-step-num label-md text-primary">{String(i + 1).padStart(2, "0")}</span>
                    <p className="body-md">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div style={{ paddingBottom: "var(--spacing-20)" }}>
            <SectionHeading title={copy.measuresTitle} />
            <p className="body-md mb-12" style={{ maxWidth: "70ch", marginTop: "-1.5rem" }}>{copy.measuresIntro}</p>
            <div className="work-grid">
              {ind.measures.map((m) => (
                <div key={m.title} className="kinetic-card-low" style={{ padding: "2rem" }}>
                  <h3 className="card-title">{m.title}</h3>
                  <p className="body-md" style={{ fontSize: "0.9375rem" }}>{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div style={{ paddingBottom: "var(--spacing-20)" }}>
            <SectionHeading title={copy.servicesTitle} />
            <div className="card-grid-2">
              {services.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="kinetic-card-low hoverable link-card">
                  <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: "2rem" }}>{s.icon}</span>
                  <h3 className="card-title">{s.name}</h3>
                  <p className="body-md">{s.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div style={{ paddingBottom: "var(--spacing-20)" }}>
            <SectionHeading title={copy.faqTitle} />
            <FaqList faqs={ind.faqs} />
          </div>
        </ScrollReveal>

        {posts.length > 0 && (
          <ScrollReveal>
            <div>
              <SectionHeading title={copy.postsTitle} />
              <div className="card-grid-3">
                {posts.map((p) => <PostCard key={p.slug} post={p} />)}
              </div>
            </div>
          </ScrollReveal>
        )}

        <CtaCard cta={{ title: { ...copy.cta.title, accent: fill(copy.cta.title.accent, { name: ind.inSentence }) }, body: copy.cta.body }} />
      </section>

      <Footer />
    </main>
  );
}
