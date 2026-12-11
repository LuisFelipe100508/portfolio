import { z } from "zod";

import { ApiError, apiGet } from "./api";
import { fallbackProjects } from "./fallback";
import { projectDetailSchema, projectSchema } from "./schemas";
import type { Project, ProjectDetail } from "./types";

// Lista de projetos: API em primeiro lugar, fallback se ela falhar.
export async function getProjects(): Promise<Project[]> {
  try {
    return await apiGet("/api/projects/", z.array(projectSchema));
  } catch (error) {
    console.warn("[projetos] API indisponível, usando o fallback:", error);
    return fallbackProjects;
  }
}

// Um projeto pelo slug. Se a API disser 404, o projeto não existe (não é
// caso de fallback). Se a API estiver fora do ar, procura no fallback.
export async function getProject(
  slug: string,
): Promise<ProjectDetail | undefined> {
  try {
    return await apiGet(
      `/api/projects/${encodeURIComponent(slug)}/`,
      projectDetailSchema,
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return undefined;

    console.warn("[projeto] API indisponível, usando o fallback:", error);
    return fallbackProjects.find((project) => project.slug === slug);
  }
}