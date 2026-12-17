import Link from "next/link";

import type { Project } from "@/lib/types";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="glass group relative flex h-full flex-col rounded-2xl p-6 transition-transform hover:-translate-y-1">
      {project.featured && (
        <span className="mb-3 w-fit rounded-full bg-accent-gradient px-3 py-1 text-xs font-semibold text-on-accent">
          Destaque
        </span>
      )}

      <h3 className="font-display text-xl font-bold">
        <Link
          href={`/projetos/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-2xl"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-muted">{project.summary}</p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologias">
        {project.technologies.map((tech) => (
          <li
            key={tech.slug}
            className="rounded-full border border-border px-3 py-1 text-xs text-muted"
          >
            {tech.name}
          </li>
        ))}
      </ul>

      <p
        aria-hidden="true"
        className="mt-5 text-sm font-semibold text-accent-secondary"
      >
        Ver estudo de caso{" "}
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </p>

      {(project.github_url || project.demo_url) && (
        <div className="relative z-10 mt-3 flex gap-4 text-sm font-semibold">
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-primary hover:underline"
            >
              GitHub<span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-primary hover:underline"
            >
              Demo<span className="sr-only"> (abre em nova aba)</span>
            </a>
          )}
        </div>
      )}
    </article>
  );
}