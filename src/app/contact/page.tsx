import UplinkForm from "@/components/UplinkForm";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import { Eyebrow, trail } from "@/components/PageBits";
import { TitleText } from "@/components/Text";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structured-data";
import { SITE } from "@/lib/site";
import { fill } from "@/lib/content/text";
import copy from "@/content/pages/contact.json";

export const metadata = pageMetadata(copy.meta);

export default function Contact() {
  return (
    <main style={{ paddingBottom: "100px", minHeight: "100vh" }}>
      <JsonLd data={breadcrumbSchema(trail({ name: copy.meta.title, path: copy.meta.path }))} />
      <Header />

      <ScrollReveal>
        <section className="container subpage-hero" style={{ paddingBottom: "5rem" }}>
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h1 className="display-lg mb-12"><TitleText title={copy.title} /></h1>

          <div className="kinetic-card tech-accent grid-asymmetric-left contact-card-outer" style={{ padding: "var(--spacing-20)", minHeight: "60vh" }}>
            <div>
              <p className="body-md mb-12" style={{ maxWidth: "80%", fontSize: "1.0625rem" }}>{copy.body}</p>

              <div className="flex gap-12 mb-12 contact-info-row">
                <address className="body-md" style={{ fontStyle: "normal" }}>
                  <span className="label-sm block mb-2">{copy.locationLabel}</span>
                  {SITE.contact.locationLines.map((line, i) => (
                    <span key={line}>{i > 0 && <br />}{line}</span>
                  ))}
                </address>
                <div className="body-md">
                  <span className="label-sm block mb-2">{copy.emailLabel}</span>
                  <a href={`mailto:${SITE.email}`} className="tech-link">{SITE.email}</a>
                </div>
                <div className="body-md">
                  <span className="label-sm block mb-2">{copy.timezoneLabel}</span>
                  {SITE.contact.timezone}
                </div>
              </div>

              <UplinkForm />
            </div>

            <div className="contact-right-panel contact-meta" style={{ position: "relative" }}>
              {copy.details.map((m) => (
                <div key={m.label} className="contact-meta-item">
                  <p className="label-sm mb-2">{m.label}</p>
                  <p className="label-md" style={{ color: "var(--text-strong)" }}>{fill(m.value, SITE.contact)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <Footer />
    </main>
  );
}
