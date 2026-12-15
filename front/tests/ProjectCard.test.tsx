import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/lib/types";

const project: Project = {
  slug: "api-django",
  title: "API Django",
  summary: "Resumo da API",
  image_url: "",
  github_url: "https://github.com/exemplo/api",
  demo_url: "",
  featured: true,
  technologies: [
    { name: "Python", slug: "python" },
    { name: "Django", slug: "django" },
  ],
};

describe("ProjectCard", () => {
  it("mostra título, resumo e tecnologias", () => {
    render(<ProjectCard project={project} />);

    expect(
      screen.getByRole("heading", { name: "API Django" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Resumo da API")).toBeInTheDocument();
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("Django")).toBeInTheDocument();
  });

  it("o título leva ao estudo de caso do projeto", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("link", { name: "API Django" })).toHaveAttribute(
      "href",
      "/projetos/api-django",
    );
  });

  it("mostra o selo só nos projetos em destaque", () => {
    const { unmount } = render(<ProjectCard project={project} />);
    expect(screen.getByText("Destaque")).toBeInTheDocument();
    unmount();

    render(<ProjectCard project={{ ...project, featured: false }} />);
    expect(screen.queryByText("Destaque")).not.toBeInTheDocument();
  });

  it("abre o GitHub em nova aba com atributos de segurança", () => {
    render(<ProjectCard project={project} />);

    const link = screen.getByRole("link", { name: /GitHub/ });
    expect(link).toHaveAttribute("href", "https://github.com/exemplo/api");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("não mostra o link da demo quando a URL está vazia", () => {
    render(<ProjectCard project={project} />);
    expect(screen.queryByRole("link", { name: /Demo/ })).not.toBeInTheDocument();
  });
});