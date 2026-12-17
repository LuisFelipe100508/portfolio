"use client";

import { m } from "motion/react";
import { useState } from "react";

import type { Skill, SkillCategory } from "@/lib/types";

import FilterChips from "./FilterChips";

type Filter = "all" | SkillCategory;

type SkillsExplorerProps = {
  skills: Skill[];
};

export default function SkillsExplorer({ skills }: SkillsExplorerProps) {
  const [filter, setFilter] = useState<Filter>("all");

  // Categorias sem repetição, na ordem em que aparecem na lista.
  const categories = Array.from(
    new Map(
      skills.map((skill) => [skill.category, skill.category_label] as const),
    ),
  );

  const options: { value: Filter; label: string }[] = [
    { value: "all", label: "Todas" },
    ...categories.map(([value, label]) => ({ value, label })),
  ];

  const visible =
    filter === "all"
      ? skills
      : skills.filter((skill) => skill.category === filter);

  return (
    <div>
      <FilterChips
        label="Filtrar por categoria"
        options={options}
        value={filter}
        onChange={setFilter}
      />

      <p aria-live="polite" className="sr-only">
        Mostrando {visible.length}{" "}
        {visible.length === 1 ? "habilidade" : "habilidades"}
      </p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((skill, index) => (
          <m.li
            key={skill.name}
            className="glass rounded-2xl p-5"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.35,
              ease: "easeOut",
              delay: Math.min(index, 8) * 0.04,
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold">{skill.name}</h3>
              <span className="text-xs text-muted">{skill.category_label}</span>
            </div>

            <div aria-hidden="true" className="mt-4 flex gap-1.5">
              {[1, 2, 3, 4, 5].map((step) => (
                <span
                  key={step}
                  className="relative h-2 flex-1 overflow-hidden rounded-full bg-border"
                >
                  {step <= skill.level && (
                    <m.span
                      className="absolute inset-0 origin-left bg-accent-gradient"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.4,
                        ease: "easeOut",
                        delay: 0.2 + step * 0.08,
                      }}
                    />
                  )}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted">Nível {skill.level} de 5</p>
          </m.li>
        ))}
      </ul>

      <p className="mt-8 text-sm text-muted">
        Escala de 1 (iniciante) a 5 (avançado).
      </p>
    </div>
  );
}