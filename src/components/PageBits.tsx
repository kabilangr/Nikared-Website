import Link from "next/link";
import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";
import { RichText, TitleText } from "./Text";
import { formatDate, postCover, type Post } from "@/lib/content/blog";
import { fill, type CtaCopy, type Faq, type Rich, type Title } from "@/lib/content/text";
import ui from "@/content/ui.json";

export type Crumb = { name: string; path: string };

/** Visible breadcrumb trail. Pair with breadcrumbSchema() for JSON-LD. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label={ui.breadcrumbs.ariaLabel} className="breadcrumbs label-sm">
      <ol>
        {crumbs.map((c, i) => (
          <li key={c.path}>
            {i < crumbs.length - 1 ? (
              <Link href={c.path} className="tech-link">{c.name}</Link>
            ) : (
              <span aria-current="page">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Builds a breadcrumb trail that starts at Home. */
export function trail(...rest: Crumb[]): Crumb[] {
  return [{ name: ui.breadcrumbs.home, path: "/" }, ...rest];
}

/** Small accent line and label above a page title. */
export function Eyebrow({ children, className = "mb-8" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex gap-4 items-center ${className}`}>
      <div className="line-accent"></div>
      <div className="label-sm text-primary">{children}</div>
    </div>
  );
}

export function PageHero({
  eyebrow,
  eyebrowPrefix,
  eyebrowInTitle = false,
  title,
  intro,
  crumbs,
  children,
}: {
  eyebrow: string;
  /** Shown before the eyebrow through CSS, so it stays out of the indexed text (e.g. "01 · "). */
  eyebrowPrefix?: string;
  /** Render the eyebrow inside the H1, so the H1 carries the page's search phrase ahead of the headline. */
  eyebrowInTitle?: boolean;
  title: Title;
  intro?: Rich;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  const label = <span data-prefix={eyebrowPrefix}>{eyebrow}</span>;
  return (
    <ScrollReveal>
      <div className="mb-12">
        {crumbs && <Breadcrumbs crumbs={crumbs} />}
        {!eyebrowInTitle && <Eyebrow>{label}</Eyebrow>}
        <h1 className="display-lg mb-8 page-title">
          {eyebrowInTitle && (
            <span className="flex gap-4 items-center mb-8 title-eyebrow">
              <span className="line-accent" aria-hidden="true"></span>
              <span className="label-sm text-primary">{label}</span>
            </span>
          )}
          <TitleText title={title} />
        </h1>
        {intro && <p className="body-md lead-text"><RichText value={intro} /></p>}
        {children}
      </div>
    </ScrollReveal>
  );
}

/** Closing call to action. Any field left out falls back to the site default in ui.json. */
export function CtaCard({ cta }: { cta?: Partial<CtaCopy> }) {
  const c = { ...ui.cta, ...cta };
  return (
    <ScrollReveal>
      <div className="kinetic-card tech-accent hoverable cta-card" style={{ textAlign: "center", padding: "var(--spacing-20)", marginTop: "var(--spacing-20)" }}>
        <h2 className="display-lg mb-8 section-heading-lg" style={{ fontSize: "2.75rem" }}>
          <TitleText title={c.title} />
        </h2>
        <p className="body-md mb-12" style={{ maxWidth: "520px", margin: "0 auto var(--spacing-12)" }}>{c.body}</p>
        <Link href={c.href ?? ui.cta.href} className="btn-primary label-md" style={{ textDecoration: "none" }}>{c.label}</Link>
      </div>
    </ScrollReveal>
  );
}

export function SectionHeading({ title }: { title: Title }) {
  return (
    <h2 className="display-lg mb-12 section-heading-lg" style={{ fontSize: "2.75rem" }}>
      <TitleText title={title} />
    </h2>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="kinetic-card-low hoverable post-card">
      <img className="post-card-cover" src={postCover(post.slug).svg} alt="" width={1200} height={630} loading="lazy" />
      <div className="post-meta label-sm">
        <span>{post.category}</span>
        <span aria-hidden>·</span>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </div>
      <h3 className="post-card-title">
        <Link href={`/blog/${post.slug}`} className="stretched-link">{post.title}</Link>
      </h3>
      <p className="body-md">{post.description}</p>
      <span className="tech-link label-md post-card-more">{fill(ui.post.readMore, { minutes: post.readingMinutes })}</span>
    </article>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="flex-col gap-4">
      {faqs.map((faq) => (
        <div key={faq.question} className="kinetic-card-low" style={{ padding: "1.5rem 2rem" }}>
          <h3 className="label-md mb-2" style={{ color: "var(--text-strong)", fontSize: "1.25rem", textTransform: "none" }}>{faq.question}</h3>
          <p className="body-md">{faq.answer}</p>
        </div>
      ))}
    </div>
  );
}

/** Icon, title, and body card used in grids across the site. */
export function InfoCard({ card, low = true, hoverable = true, padding = "2rem", iconSize = "2.5rem", bodySize = "0.9375rem", headingStyle }: {
  card: { title: string; body: string; icon?: string };
  low?: boolean;
  hoverable?: boolean;
  padding?: string;
  iconSize?: string;
  bodySize?: string;
  headingStyle?: "card" | "label";
}) {
  return (
    <div className={`${low ? "kinetic-card-low" : "kinetic-card"}${hoverable ? " hoverable" : ""}`} style={{ padding }}>
      {card.icon && <span aria-hidden="true" className="material-symbols-outlined text-primary mb-4" style={{ fontSize: iconSize }}>{card.icon}</span>}
      {headingStyle === "label" ? (
        <h3 className="label-md mb-4" style={{ fontSize: "1.25rem", color: "var(--text-strong)", textTransform: "none" }}>{card.title}</h3>
      ) : (
        <h3 className="card-title">{card.title}</h3>
      )}
      <p className="body-md" style={{ fontSize: bodySize }}>{card.body}</p>
    </div>
  );
}

/** Body of a legal page: a "Legal" eyebrow, the title, and the last-updated date. */
export function LegalHeader({ title, updated }: { title: Title; updated: string }) {
  return (
    <>
      <Eyebrow>{ui.legalLabel}</Eyebrow>
      <h1 className="display-lg mb-4"><TitleText title={title} /></h1>
      <p className="label-sm mb-12" style={{ color: "var(--on-surface-variant)" }}>{fill(ui.lastUpdated, { date: updated })}</p>
    </>
  );
}
