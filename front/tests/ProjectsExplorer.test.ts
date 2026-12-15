import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import ProjectsExplorer from "@/components/ProjectsExplorer";
import type { Project } from "@/lib/types";

function makeProject(slug: string, techs: string[]): Project {
  return {
    slug,
    title: `Projeto ${slug}`,
    summary: "Resumo",
    image_url: "",
    github_url: "",
    demo_url: "",
    featured: false,
    technologies: techs.map((name) => ({ name, slug: name.toLowerCase() })),
  };
}

const projects = [
  makeProject("a", ["Python", "Django"]),
  makeProject("b", ["React"]),
  makeProject("c", ["Python"]),
];

describe("ProjectsExplorer", () => {
  it("mostra todos os projetos no início", () => {
    render(<ProjectsExplorer projects={projects} />);
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });

  it("filtra os projetos ao escolher uma tecnologia", async () => {
    const user = userEvent.setup();
    render(<ProjectsExplorer projects={projects} />);

    await user.click(screen.getByRole("button", { name: "React" }));

    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(
      screen.getByRole("heading", { name: "Projeto b" }),
    ).toBeInTheDocument();
  });

  it("marca o filtro ativo e volta a mostrar tudo em Todas", async () => {
    const user = userEvent.setup();
    render(<ProjectsExplorer projects={projects} />);

    await user.click(screen.getByRole("button", { name: "Python" }));
    expect(screen.getByRole("button", { name: "Python" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByRole("article")).toHaveLength(2);

    await user.click(screen.getByRole("button", { name: "Todas" }));
    expect(screen.getAllByRole("article")).toHaveLength(3);
  });

  it("não mostra filtros quando há só uma tecnologia", () => {
    render(
      <ProjectsExplorer
        projects={[makeProject("a", ["Python"]), makeProject("b", ["Python"])]}
      />,
    );
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});