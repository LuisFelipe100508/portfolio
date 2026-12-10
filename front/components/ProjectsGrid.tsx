import type { Project } from "@/lib/types";

import ProjectCard from "./ProjectCard";

type ProjectsGridProps = {
  projects: Project[];
};

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  if (projects.length === 0) {
    return <p className="text-muted">Nenhum projeto publicado ainda.</p>;
  }

  return (
    <ul className="projects-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  );
}