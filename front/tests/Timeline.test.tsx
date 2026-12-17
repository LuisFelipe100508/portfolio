import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Timeline from "@/components/Timeline";
import type { TimelineEntry } from "@/lib/types";

const entries: TimelineEntry[] = [
  {
    kind: "work",
    period: "Set 2026 – atual",
    title: "Estágio em TI",
    organization: "Empresa Exemplo",
    description: "Descrição do estágio.",
  },
  {
    kind: "education",
    period: "Mar 2026 – atual",
    title: "Ciência da Computação",
    organization: "IFSULDEMINAS",
    description: "Graduação em andamento.",
  },
];

describe("Timeline", () => {
  it("lista as entradas na ordem recebida", () => {
    render(<Timeline entries={entries} />);

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(2);
    expect(
      within(items[0]).getByRole("heading", { name: "Estágio em TI" }),
    ).toBeInTheDocument();
    expect(
      within(items[1]).getByRole("heading", { name: "Ciência da Computação" }),
    ).toBeInTheDocument();
  });

  it("identifica o tipo de cada entrada", () => {
    render(<Timeline entries={entries} />);

    expect(screen.getByText("Experiência")).toBeInTheDocument();
    expect(screen.getByText("Formação")).toBeInTheDocument();
  });

  it("mostra organização, período e descrição", () => {
    render(<Timeline entries={entries} />);

    expect(screen.getByText("Empresa Exemplo")).toBeInTheDocument();
    expect(screen.getByText("Set 2026 – atual")).toBeInTheDocument();
    expect(screen.getByText("Graduação em andamento.")).toBeInTheDocument();
  });
});