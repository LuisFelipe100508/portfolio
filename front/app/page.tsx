import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsGrid from "@/components/ProjectsGrid";
import Section from "@/components/Section";
import { fallbackProjects } from "@/lib/fallback";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section
          id="sobre"
          title="Sobre mim"
          description="Em construção: aqui entra a minha trajetória, do suporte de TI ao desenvolvimento full stack."
        />

        <Section
          id="projetos"
          title="Projetos"
          description="Cada projeto terá um estudo de caso com problema, solução e decisões técnicas."
        >
          <ProjectsGrid projects={fallbackProjects} />
        </Section>

        <Section
          id="habilidades"
          title="Habilidades"
          description="Em construção: visual interativo das minhas habilidades."
        />

        <Section
          id="contato"
          title="Contato"
          description="Em construção: formulário seguro e links de LinkedIn e GitHub."
        />
      </main>
    </>
  );
}