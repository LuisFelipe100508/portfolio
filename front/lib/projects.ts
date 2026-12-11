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

// Um projeto pelo slug. Três desfechos possíveis:
// 1. A API devolve o projeto.
// 2. A API diz 404: o projeto não existe (devolve undefined, vira página 404).
// 3. A API não responde: usa o fallback; se o projeto não estiver lá,
//    lança um erro (e o visitante vê a tela de erro com "Tentar novamente"),
//    em vez de mostrar um 404 falso.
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

    console.warn("[projeto] API indisponível, tentando o fallback:", error);

    const fromFallback = fallbackProjects.find(
      (project) => project.slug === slug,
    );
    if (fromFallback) return fromFallback;

    throw new ApiError("A API está indisponível e o projeto não está no fallback.");
  }
}