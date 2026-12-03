import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs, trail } from "@/components/PageBits";
import { LegalSections, SITE_VALUES } from "@/components/Legal";
import { ContentLink, RichText, TitleText } from "@/components/Text";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { SITE } from "@/lib/site";
import { getProduct } from "@/lib/content/products";
import { PRIVACY_POLICIES, getPolicy } from "@/lib/content/privacy";
import { fill, fillRich } from "@/lib/content/text";
import copy from "@/content/pages/product-privacy.json";
import productsPage from "@/content/pages/products.json";
import detail from "@/content/pages/product-detail.json";

export const dynamicParams = false;

/** Only products whose policy is hosted here get a page. */
export function generateStaticParams() {
  return PRIVACY_POLICIES.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product || !getPolicy(slug)) return {};
  return pageMetadata({
    title: fill(copy.metaTitle, { name: product.name }),
    description: fill(copy.metaDescription, { name: product.name }),
    path: `/products/${slug}/privacy`,
    image: { ...detail.ogImage, url: fill(detail.ogImage.url, product), alt: fill(detail.ogImage.alt, product) },
  });
}

export default async function ProductPrivacy({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  const policy = getPolicy(slug);
  if (!product || !policy) notFound();

  const crumbs = trail(
    { name: productsPage.meta.title, path: productsPage.meta.path },
    { name: product.name, path: `/products/${slug}` },
    { name: copy.crumb, path: `/products/${slug}/privacy` },
  );
  const values = { ...SITE_VALUES, email: SITE.supportEmail, name: product.name };

  return (
    <main style={{ paddingBottom: "100px", minHeight: "100vh" }}>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <Header />

      <section className="container subpage-hero" style={{ maxWidth: "820px" }}>
        <Breadcrumbs crumbs={crumbs} />
        <h1 className="display-lg mb-4">
          <TitleText title={{ ...copy.title, text: fill(copy.title.text, values) }} />
        </h1>
        <p className="label-sm mb-12" style={{ color: "var(--on-surface-variant)" }}>
          {fill(copy.byline, { app: policy.app, developer: SITE.legalName, date: policy.effective })}
        </p>

        <div className="flex-col gap-8 body-md" style={{ fontSize: "1.0625rem" }}>
          <div className="kinetic-card-low">
            <p><strong>{copy.summaryLabel}</strong> {policy.summary}</p>
          </div>

          <LegalSections sections={policy.sections} values={values} />

          <div className="flex-col gap-4">
            <h2 className="label-md" style={{ color: "var(--text-strong)", fontSize: "1.375rem", textTransform: "none" }}>{copy.contactTitle}</h2>
            <p><RichText value={fillRich(copy.contact, values)} /></p>
          </div>

          <p>
            <ContentLink link={{ label: fill(copy.back, values), href: `/products/${slug}` }} className="tech-link label-md" />
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
