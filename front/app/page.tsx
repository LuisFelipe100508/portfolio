import Link from "next/link";

import Button from "@/components/Button";
import Hero from "@/components/Hero";
import ProjectsGrid from "@/components/ProjectsGrid";
import Reveal from "@/components/Reveal";
import Section from "@/components/Section";
import { siteConfig } from "@/lib/content";
import { getProjects } from "@/lib/projects";

export default async function Home() {
  const projects = await getProjects();
  const featured = projects.filter((project) => project.featured);
  const shown = (featured.length > 0 ? featured : projects).slice(0, 3);

  return (
    <>
      <Hero />

      <Section
        id="destaques"
        title="Projetos em destaque"
        description="Uma amostra do que venho construindo. Cada projeto tem um estudo de caso completo."
      >
        <ProjectsGrid projects={shown} />
        <div className="mt-8">
          <Button href="/projetos" variant="secondary">
            Ver todos os projetos
          </Button>
        </div>
      </Section>

      <Section id="explorar" title="Explore o site">
        <ul className="grid gap-6 sm:grid-cols-2">
          {siteConfig.explore.map((item, index) => (
            <li key={item.href}>
              <Reveal delay={index * 0.08} className="h-full">
                <Link
                  href={item.href}
                  className="glass block h-full rounded-2xl p-6 transition-transform hover:-translate-y-1"
                >
                  <h3 className="font-display text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-muted">{item.description}</p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}