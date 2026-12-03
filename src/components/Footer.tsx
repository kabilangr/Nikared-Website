import Link from "next/link";
import { ContentLink } from "./Text";
import { SERVICES } from "@/lib/content/services";
import { INDUSTRIES } from "@/lib/content/industries";
import { PRODUCTS } from "@/lib/content/products";
import { SITE } from "@/lib/site";
import ui from "@/content/ui.json";

const f = ui.footer;

export default function Footer() {
  return (
    <footer
      className="container"
      style={{
        borderTop: "1px solid var(--ghost-border)",
        opacity: 0.9,
        paddingTop: "3rem",
        paddingBottom: "2rem",
        marginTop: "5rem",
      }}
    >
      <nav className="footer-grid" aria-label={f.ariaLabel}>
        <div className="footer-col">
          <p className="label-sm text-primary">{f.services.heading}</p>
          <ContentLink link={f.services.all} className="tech-link body-md" />
          {SERVICES.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="tech-link body-md">{s.name}</Link>
          ))}
        </div>
        <div className="footer-col">
          <p className="label-sm text-primary">{f.products.heading}</p>
          <ContentLink link={f.products.all} className="tech-link body-md" />
          {PRODUCTS.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="tech-link body-md">{p.name}</Link>
          ))}
        </div>
        <div className="footer-col">
          <p className="label-sm text-primary">{f.industries.heading}</p>
          {INDUSTRIES.map((i) => (
            <Link key={i.slug} href={`/industries/${i.slug}`} className="tech-link body-md">{i.name}</Link>
          ))}
        </div>
        <div className="footer-col">
          <p className="label-sm text-primary">{f.company.heading}</p>
          {f.company.links.map((l) => <ContentLink key={l.href} link={l} className="tech-link body-md" />)}
          <a href={`mailto:${SITE.email}`} className="tech-link body-md">{SITE.email}</a>
        </div>
        <div className="footer-col">
          <p className="label-sm text-primary">{f.legal.heading}</p>
          {f.legal.links.map((l) => <ContentLink key={l.href} link={l} className="tech-link body-md" />)}
        </div>
      </nav>
      <div className="label-md" style={{ color: "var(--text-strong)", marginTop: "2.5rem" }}>
        {f.copyright}
      </div>
    </footer>
  );
}
