import { siteConfig } from "@/lib/content";

import Button from "./Button";
import Container from "./Container";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-[calc(100svh-4rem)] items-center py-16"
    >
      <Container>
        <p className="font-display text-sm font-semibold uppercase tracking-widest text-accent-cyan">
          {siteConfig.role}
        </p>

        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
          {siteConfig.headline}{" "}
          <span className="text-gradient">{siteConfig.highlight}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted">{siteConfig.intro}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#projetos">Ver projetos</Button>
          <Button href="#contato" variant="secondary">
            Falar comigo
          </Button>
        </div>
      </Container>
    </section>
  );
}