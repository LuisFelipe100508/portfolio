import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import Container from "@/components/Container";
import { getProject, getProjects } from "@/lib/projects";
import { siteConfig } from "@/lib/content";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) return { title: "Projeto não encontrado" };

  const path = `/projetos/${project.slug}`;

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      siteName: siteConfig.name,
      title: project.title,
      description: project.summary,
      url: path,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) notFound();

  const blocks = [
    { title: "O problema", text: project.problem },
    { title: "A solução", text: project.solution },
    { title: "Decisões técnicas", text: project.decisions },
    { title: "Resultados", text: project.results },
  ].filter((block) => block.text.trim() !== "");

  return (
    <article className="pb-24">
      <header className="py-16 sm:py-20">
        <Container>
          <Link
            href="/projetos"
            className="text-sm font-semibold text-accent-cyan hover:underline"
          >
            ← Todos os projetos
          </Link>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">{project.summary}</p>

          <ul aria-label="Tecnologias" className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech.slug}
                className="rounded-full border border-border px-3 py-1 text-sm text-muted"
              >
                {tech.name}
              </li>
            ))}
          </ul>

          {(project.github_url || project.demo_url) && (
            <div className="mt-6 flex gap-5 font-semibold">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-cyan hover:underline"
                >
                  Código no GitHub
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent-cyan hover:underline"
                >
                  Ver demo
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              )}
            </div>
          )}
        </Container>
      </header>

      <Container className="space-y-12">
        {blocks.map((block) => (
          <section key={block.title} className="max-w-3xl">
            <h2 className="font-display text-2xl font-bold">{block.title}</h2>
            <p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-muted">
              {block.text}
            </p>
          </section>
        ))}
      </Container>
    </article>
  );
}