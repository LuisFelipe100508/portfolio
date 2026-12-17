import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import SkillsExplorer from "@/components/SkillsExplorer";
import type { Skill } from "@/lib/types";

const skills: Skill[] = [
  { name: "Python", category: "backend", category_label: "Back-end", level: 4 },
  { name: "Django", category: "backend", category_label: "Back-end", level: 4 },
  { name: "React", category: "frontend", category_label: "Front-end", level: 1 },
];

describe("SkillsExplorer", () => {
  it("mostra todas as habilidades no início", () => {
    render(<SkillsExplorer skills={skills} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("filtra por categoria ao clicar no botão", async () => {
    const user = userEvent.setup();
    render(<SkillsExplorer skills={skills} />);

    await user.click(screen.getByRole("button", { name: "Front-end" }));

    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "React" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Front-end" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("mostra o nível de cada habilidade em texto", () => {
    render(<SkillsExplorer skills={skills} />);
    expect(screen.getByText("Nível 1 de 5")).toBeInTheDocument();
    expect(screen.getAllByText("Nível 4 de 5")).toHaveLength(2);
  });

  it("anuncia a quantidade no singular e no plural", async () => {
    const user = userEvent.setup();
    render(<SkillsExplorer skills={skills} />);

    expect(screen.getByText("Mostrando 3 habilidades")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Front-end" }));
    expect(screen.getByText("Mostrando 1 habilidade")).toBeInTheDocument();
  });
});