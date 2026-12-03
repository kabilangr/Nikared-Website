import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { CtaCard, PageHero, PostCard, trail } from "@/components/PageBits";
import { ContentLink } from "@/components/Text";
import { SITE } from "@/lib/site";
import { fill } from "@/lib/content/text";
import ui from "@/content/ui.json";
import copy from "@/content/pages/blog.json";
import { pageMetadata } from "@/lib/metadata";
import { blogSchema, breadcrumbSchema } from "@/lib/structured-data";
import { formatDate, getAllPosts, postCover } from "@/lib/content/blog";

const base = pageMetadata(copy.meta);

export const metadata: Metadata = {
  ...base,
  alternates: {
    canonical: "/blog/",
    types: { "application/rss+xml": [{ url: copy.feed.href, title: SITE.blog.name }] },
  },
};

const crumbs = trail({ name: copy.crumb, path: copy.meta.path });

export default function Blog() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;

  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd data={[blogSchema(posts), breadcrumbSchema(crumbs)]} />
      <Header />

      <section className="container subpage-hero">
        <PageHero eyebrow={copy.hero.eyebrow} title={copy.hero.title} intro={copy.hero.intro} crumbs={crumbs}>
          <p className="label-sm mt-8">
            <ContentLink link={{ ...copy.feed, plain: true }} />
          </p>
        </PageHero>

        {featured && (
          <ScrollReveal>
            <article className="kinetic-card tech-accent hoverable post-featured">
              <img className="post-featured-cover" src={postCover(featured.slug).svg} alt={featured.coverAlt} width={1200} height={630} />
              <div className="post-featured-body">
              <div className="post-meta label-sm">
                <span>{ui.post.latest}</span>
                <span aria-hidden>·</span>
                <span>{featured.category}</span>
                <span aria-hidden>·</span>
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              </div>
              <h2 className="display-lg section-heading-lg mb-8" style={{ fontSize: "2.25rem", lineHeight: 1.1 }}>
                <Link href={`/blog/${featured.slug}`} className="stretched-link">{featured.title}</Link>
              </h2>
              <p className="body-md mb-8" style={{ fontSize: "1.0625rem" }}>{featured.description}</p>
              <span className="tech-link label-md">{fill(ui.post.readMore, { minutes: featured.readingMinutes })}</span>
              </div>
            </article>
          </ScrollReveal>
        )}

        <div className="card-grid-3" style={{ marginTop: "1.5rem" }}>
          {rest.map((p, i) => (
            <ScrollReveal key={p.slug} delay={i * 60}>
              <PostCard post={p} />
            </ScrollReveal>
          ))}
        </div>

        <CtaCard cta={copy.cta} />
      </section>

      <Footer />
    </main>
  );
}
