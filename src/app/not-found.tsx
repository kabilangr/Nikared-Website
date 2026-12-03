import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageHero } from "@/components/PageBits";
import { ContentLink } from "@/components/Text";
import copy from "@/content/pages/not-found.json";

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main style={{ paddingBottom: "100px", minHeight: "100vh" }}>
      <Header />
      <section className="container subpage-hero">
        <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro}>
          <ul className="flex-col gap-4" style={{ listStyle: "none", padding: 0, marginTop: "var(--spacing-8)" }}>
            {copy.links.map((l) => (
              <li key={l.href}>
                <ContentLink link={l} className="tech-link label-md" />
              </li>
            ))}
          </ul>
        </PageHero>
      </section>
      <Footer />
    </main>
  );
}
