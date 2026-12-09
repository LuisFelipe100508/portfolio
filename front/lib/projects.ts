import { fallbackProjects } from "./fallback";
import type { ProjectDetail } from "./types";

// Camada de acesso aos dados. Hoje lê o arquivo de fallback.
// Na Fase 3, só este arquivo muda para buscar na API do Django.

export async function getProjects(): Promise<ProjectDetail[]> {
  return fallbackProjects;
}

export async function getProject(
  slug: string,
): Promise<ProjectDetail | undefined> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug);
}