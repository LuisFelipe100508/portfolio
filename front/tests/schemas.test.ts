import { describe, expect, it } from "vitest";

import { projectSchema } from "@/lib/schemas";

const validProject = {
  slug: "api-django",
  title: "API Django",
  summary: "Resumo",
  image_url: "",
  github_url: "https://github.com/exemplo/api",
  demo_url: "",
  featured: false,
  technologies: [{ name: "Python", slug: "python" }],
};

describe("projectSchema", () => {
  it("aceita um projeto válido", () => {
    expect(projectSchema.safeParse(validProject).success).toBe(true);
  });

  it("rejeita links com esquema perigoso", () => {
    const result = projectSchema.safeParse({
      ...validProject,
      github_url: "javascript:alert(1)",
    });
    expect(result.success).toBe(false);
  });

  it("rejeita um projeto sem título", () => {
    const result = projectSchema.safeParse({ ...validProject, title: undefined });
    expect(result.success).toBe(false);
  });

  it("rejeita tecnologias em formato errado", () => {
    const result = projectSchema.safeParse({
      ...validProject,
      technologies: "Python",
    });
    expect(result.success).toBe(false);
  });
});