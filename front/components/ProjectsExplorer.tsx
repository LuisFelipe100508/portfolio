"use client";

import { useState } from "react";

import type { Project } from "@/lib/types";

import FilterChips from "./FilterChips";
import ProjectsGrid from "./ProjectsGrid";

const ALL = "all";

type ProjectsExplorerProps = {
  projects: Project[];
};

export default function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [selected, setSelected] = useState<string>(ALL);

  // Tecnologias usadas nos projetos, sem repetição e em ordem alfabética.
  const technologies = Array.from(
    new Map(
      projects
        .flatMap((project) => project.technologies)
        .map((tech) => [tech.slug, tech.name] as const),
    ),
  ).sort((a, b) => a[1].localeCompare(b[1], "pt-BR"));

  const options = [
    { value: ALL, label: "Todas" },
    ...technologies.map(([value, label]) => ({ value, label })),
  ];

  // Se a tecnologia escolhida deixar de existir (a lista foi renovada),
  // volta para "Todas".
  const active = options.some((option) => option.value === selected)
    ? selected
    : ALL;

  const visible =
    active === ALL
      ? projects
      : projects.filter((project) =>
          project.technologies.some((tech) => tech.slug === active),
        );

  return (
    <div>
      {technologies.length > 1 && (
        <FilterChips
          label="Filtrar projetos por tecnologia"
          options={options}
          value={active}
          onChange={setSelected}
        />
      )}

      <p aria-live="polite" className="sr-only">
                Mostrando {visible.length}{" "}
                {visible.length === 1 ? "projeto" : "projetos"}
      </p>

      <div className={technologies.length > 1 ? "mt-8" : ""}>
        <ProjectsGrid projects={visible} />
      </div>
    </div>
  );
}