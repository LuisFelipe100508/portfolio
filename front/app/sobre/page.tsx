import type { Metadata } from "next";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { siteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Trajetória de Luis Felipe Silva: do suporte de TI ao desenvolvimento full stack.",
};

export default function AboutPage() {
  const { about } = siteConfig;

  return (
    <>
      <PageHeader eyebrow="Sobre" title="Sobre mim" description={about.lead} />

      <Container className="space-y-12 pb-24">
        <section className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold">Minha trajetória</h2>
          <div className="mt-4 space-y-4 text-lg leading-relaxed text-muted">
            {about.journey.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold">O que busco</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{about.goal}</p>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold">Sobre este site</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{about.site}</p>
        </section>
      </Container>
    </>
  );
}