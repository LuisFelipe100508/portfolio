import { fallbackSkills } from "./fallback";
import type { Skill } from "./types";

// Camada de acesso aos dados. Hoje lê o arquivo de fallback.
// Na Fase 3, só este arquivo muda para buscar na API do Django.

export async function getSkills(): Promise<Skill[]> {
  return fallbackSkills;
}