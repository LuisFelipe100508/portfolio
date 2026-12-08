import Header from "@/components/Header";
import Hero from "@/components/Hero";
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
          description="Em construção: grade de cards com filtro por tecnologia."
        >
          <ul className="list-disc space-y-1 pl-5 text-muted">
            {fallbackProjects.map((projeto) => (
              <li key={projeto.slug}>{projeto.title}</li>
            ))}
          </ul>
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