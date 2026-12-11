import { z } from "zod";

// Formato esperado das respostas da API Django.
// Se a API devolver algo diferente, a validação falha e o site usa o fallback.

// Links vazios são permitidos; os preenchidos precisam ser http ou https.
// Isso impede esquemas perigosos, como "javascript:...", mesmo que algo
// escape da validação do back-end.
const safeUrl = z
  .string()
  .refine((value) => value === "" || /^https?:\/\//i.test(value), {
    message: "URL inválida",
  });

export const technologySchema = z.object({
  name: z.string(),
  slug: z.string(),
});

export const projectSchema = z.object({
  slug: z.string(),
  title: z.string(),
  summary: z.string(),
  image_url: safeUrl,
  github_url: safeUrl,
  demo_url: safeUrl,
  featured: z.boolean(),
  technologies: z.array(technologySchema),
});

export const projectDetailSchema = projectSchema.extend({
  problem: z.string(),
  solution: z.string(),
  decisions: z.string(),
  results: z.string(),
});

export const skillSchema = z.object({
  name: z.string(),
  category: z.enum(["backend", "frontend", "database", "tools", "other"]),
  category_label: z.string(),
  level: z.number().int().min(1).max(5),
});