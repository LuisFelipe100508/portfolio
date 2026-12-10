"use client";

import { useState } from "react";

import type { Skill, SkillCategory } from "@/lib/types";

type Filter = "all" | SkillCategory;

type SkillsExplorerProps = {
  skills: Skill[];
};

export default function SkillsExplorer({ skills }: SkillsExplorerProps) {
  const [filter, setFilter] = useState<Filter>("all");

  // Categorias sem repetição, na ordem em que aparecem na lista.
  const categories = Array.from(
    new Map(skills.map((skill) => [skill.category, skill.category_label] as const)),
  );

  const options: { value: Filter; label: string }[] = [
    { value: "all", label: "Todas" },
    ...categories.map(([value, label]) => ({ value, label })),
  ];

  const visible =
    filter === "all" ? skills : skills.filter((skill) => skill.category === filter);

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrar por categoria"
        className="flex flex-wrap gap-2"
      >
        {options.map((option) => {
          const pressed = filter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={pressed}
              onClick={() => setFilter(option.value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                pressed
                  ? "bg-accent-gradient text-on-accent"
                  : "border border-border text-muted hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        Mostrando {visible.length} habilidades
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((skill) => (
          <li key={skill.name} className="glass rounded-2xl p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold">{skill.name}</h3>
              <span className="text-xs text-muted">{skill.category_label}</span>
            </div>

            <div aria-hidden="true" className="mt-4 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((step) => (
                <span
                  key={step}
                  className={`h-2 flex-1 rounded-full ${
                    step <= skill.level ? "bg-accent-gradient" : "bg-border"
                  }`}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">Nível {skill.level} de 5</p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-muted">
        Escala de 1 (iniciante) a 5 (avançado).
      </p>
    </div>
  );
}