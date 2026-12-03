import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, CtaCard, PostCard, trail } from "@/components/PageBits";
import { RichText, TitleText } from "@/components/Text";
import { fill, fillRich } from "@/lib/content/text";
import ui from "@/content/ui.json";
import copy from "@/content/pages/blog-post.json";
import blogPage from "@/content/pages/blog.json";
import { pageMetadata } from "@/lib/metadata";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/structured-data";
import { POSTS, formatDate, getAllPosts, getPost, postCover, wordCount, type Block } from "@/lib/content/blog";
import { SITE_URL } from "@/lib/site";
import { getService } from "@/lib/content/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const cover = postCover(p.slug);
  return pageMetadata({
    title: p.metaTitle ?? p.title,
    description: p.description,
    path: `/blog/${p.slug}`,
    keywords: p.tags,
    article: { publishedTime: p.date, modifiedTime: p.updated, tags: p.tags, section: p.category },
    image: { url: `${SITE_URL}${cover.png}`, width: cover.width, height: cover.height, alt: p.coverAlt },
  });
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "p":
      return <p key={i}>{b.text}</p>;
    case "h2":
      return <h2 key={i}>{b.text}</h2>;
    case "h3":
      return <h3 key={i}>{b.text}</h3>;
    case "ul":
      return <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>;
    case "ol":
      return <ol key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ol>;
    case "quote":
      return <blockquote key={i}>{b.text}</blockquote>;
    case "callout":
      return (
        <aside key={i} className="prose-callout">
          <p className="label-sm text-primary">{b.title}</p>
          <p>{b.text}</p>
        </aside>
      );
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const crumbs = trail({ name: blogPage.crumb, path: blogPage.meta.path }, { name: post.title, path: `/blog/${post.slug}` });
  const service = getService(post.service);
  const cover = postCover(post.slug);
  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.service === post.service) - Number(a.service === post.service))
    .slice(0, copy.relatedCount);

  return (
    <main style={{ paddingBottom: "100px" }}>
      <JsonLd data={[blogPostingSchema({ ...post, wordCount: wordCount(post.body), image: cover.png }), breadcrumbSchema(crumbs)]} />
      <Header />

      <article className="container subpage-hero">
        <div className="post-header">
          <Breadcrumbs crumbs={crumbs} />
          <div className="post-meta label-sm mb-8">
            <span>{post.category}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden>·</span>
            <span>{fill(ui.post.readTime, { minutes: post.readingMinutes })}</span>
          </div>
          <h1 className="display-lg mb-8 post-title">{post.title}</h1>
          <p className="body-md lead-text">{post.description}</p>
          <p className="label-sm" style={{ marginTop: "1.5rem", color: "var(--on-surface-variant)" }}>{copy.byline}</p>
        </div>

        <figure className="post-cover">
          <img src={cover.svg} alt={post.coverAlt} width={cover.width} height={cover.height} fetchPriority="high" />
        </figure>

        <div className="prose">
          {post.body.map(renderBlock)}

          {service && (
            <aside className="prose-callout prose-service">
              <p className="label-sm text-primary">{copy.helpLabel}</p>
              <p>
                <RichText value={fillRich(copy.help, { service: service.name.toLowerCase(), slug: service.slug })} />
              </p>
            </aside>
          )}

          <ul className="chip-list" aria-label={ui.post.tagsLabel} style={{ marginTop: "2.5rem" }}>
            {post.tags.map((t) => <li key={t} className="label-sm ghost-border">{t}</li>)}
          </ul>
        </div>

        {related.length > 0 && (
          <section style={{ marginTop: "var(--spacing-20)" }} aria-labelledby="related-heading">
            <h2 id="related-heading" className="display-lg mb-12 section-heading-lg" style={{ fontSize: "2.25rem" }}>
              <TitleText title={copy.relatedTitle} />
            </h2>
            <div className="card-grid-3">
              {related.map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </section>
        )}

        <CtaCard />
      </article>

      <Footer />
    </main>
  );
}
