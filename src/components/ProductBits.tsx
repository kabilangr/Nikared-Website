import Link from "next/link";
import { productLink, type Product } from "@/lib/content/products";
import { fill } from "@/lib/content/text";
import ui from "@/content/ui.json";

/** Phone frame sized to the screenshot's own aspect ratio. */
export function PhoneShot({ src, alt, width, height, priority = false }: { src: string; alt: string; width: number; height: number; priority?: boolean }) {
  return (
    <div className="phone-frame" style={{ aspectRatio: `${width} / ${height}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading={priority ? "eager" : "lazy"} />
    </div>
  );
}

/** "Coming soon" pill shown next to products that have not launched. */
export function SoonBadge({ product }: { product: Product }) {
  if (product.status !== "coming-soon") return null;
  return <span className="platform-status is-soon">{ui.product.comingSoon}</span>;
}

/** Product visual: a phone frame for app screenshots, or a rounded illustration. */
export function ProductVisual({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { hero } = product;
  if (hero.kind === "phone") {
    return (
      <div className="product-visual">
        <PhoneShot {...hero} priority={priority} />
      </div>
    );
  }
  return (
    <div className="product-visual">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="product-illustration" src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} loading={priority ? "eager" : "lazy"} />
    </div>
  );
}

/** Logo, name, and category. Lazy by default; pass priority when it sits above the fold. */
export function ProductMark({ product, size = 56, priority = false }: { product: Product; size?: number; priority?: boolean }) {
  return (
    <div className="product-mark">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={product.logo} alt={product.logoAlt} width={size} height={size} loading={priority ? "eager" : "lazy"} />
      <div>
        <p className="product-name">
          {product.name} <span className="product-native" lang="ta">{product.nativeName}</span>
        </p>
        <p className="label-sm">{product.category}</p>
        {product.status === "coming-soon" && (
          <p className="product-mark-badge"><SoonBadge product={product} /></p>
        )}
      </div>
    </div>
  );
}

export function PlatformList({ product }: { product: Product }) {
  return (
    <ul className="platform-list">
      {product.platforms.map((pl) => (
        <li key={pl.label}>
          <span className={`platform-status ${pl.status === "Live" ? "is-live" : ""}`}>{pl.status}</span>
          {pl.href ? (
            <a href={pl.href} target="_blank" rel="noopener" className="tech-link">{pl.label} ↗</a>
          ) : (
            <span>{pl.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Wide product card used on /products and the home page. */
export function ProductFeature({ product, reverse = false, headingLevel = 2 }: { product: Product; reverse?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const link = productLink(product);
  return (
    <article className={`kinetic-card hoverable product-feature${reverse ? " is-reverse" : ""}`} style={{ ["--product-accent" as string]: product.accent }}>
      <div className="product-feature-text">
        <ProductMark product={product} />
        <H className="product-feature-title">{product.tagline}</H>
        <p className="body-md mb-8">{product.summary}</p>
        <ul className="service-deliverables mb-8">
          {product.features.slice(0, 4).map((f) => <li key={f.title}>{f.title}</li>)}
        </ul>
        <div className="flex gap-4 flex-wrap product-actions">
          <Link href={`/products/${product.slug}`} className="btn-primary label-md" style={{ textDecoration: "none" }}>{fill(ui.product.about, { name: product.name })}</Link>
          {link ? (
            <a href={link.href} target="_blank" rel="noopener" className="btn-secondary label-md" style={{ textDecoration: "none" }}>{link.label} ↗</a>
          ) : (
            <Link href={ui.product.earlyAccess.href} className="btn-secondary label-md" style={{ textDecoration: "none" }}>{ui.product.earlyAccess.label}</Link>
          )}
        </div>
      </div>
      <ProductVisual product={product} />
    </article>
  );
}

/** Link to a product's privacy policy: on this site, or on the product's own site. */
export function PrivacyLink({ product }: { product: Product }) {
  const label = fill(ui.product.privacyPolicy, { name: product.name });
  return product.privacy.startsWith("/") ? (
    <Link href={product.privacy} className="tech-link">{label}</Link>
  ) : (
    <a href={product.privacy} target="_blank" rel="noopener" className="tech-link">{label} ↗</a>
  );
}
