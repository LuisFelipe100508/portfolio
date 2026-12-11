import { z } from "zod";

import { apiGet } from "./api";
import { fallbackSkills } from "./fallback";
import { skillSchema } from "./schemas";
import type { Skill } from "./types";

// Habilidades: API em primeiro lugar, fallback se ela falhar.
export async function getSkills(): Promise<Skill[]> {
  try {
    return await apiGet("/api/skills/", z.array(skillSchema));
  } catch (error) {
    console.warn("[habilidades] API indisponível, usando o fallback:", error);
    return fallbackSkills;
  }
}