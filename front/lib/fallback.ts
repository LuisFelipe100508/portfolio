import type { ProjectDetail, Skill, Technology } from "./types";

// Dados estáticos usados quando a API estiver dormindo ou indisponível.
// Espelham os dados de exemplo do back-end (comando seed_exemplos).

const tech: Record<string, Technology> = {
  python: { name: "Python", slug: "python" },
  django: { name: "Django", slug: "django" },
  postgresql: { name: "PostgreSQL", slug: "postgresql" },
  react: { name: "React", slug: "react" },
  typescript: { name: "TypeScript", slug: "typescript" },
  tailwind: { name: "Tailwind CSS", slug: "tailwind-css" },
};

export const fallbackProjects: ProjectDetail[] = [
  {
    slug: "exemplo-api-de-tarefas",
    title: "Exemplo: API de tarefas",
    summary: "Projeto de exemplo. Troque pelo seu projeto real no Admin.",
    image_url: "",
    github_url: "",
    demo_url: "",
    featured: true,
    technologies: [tech.python, tech.django, tech.postgresql],
    problem: "Descreva aqui o problema que o projeto resolve.",
    solution: "Descreva aqui como você resolveu o problema.",
    decisions: "Explique as escolhas técnicas e por que as fez.",
    results: "Conte o que foi alcançado, com números se possível.",
  },
  {
    slug: "exemplo-painel-de-dados",
    title: "Exemplo: Painel de dados",
    summary: "Projeto de exemplo. Troque pelo seu projeto real no Admin.",
    image_url: "",
    github_url: "",
    demo_url: "",
    featured: true,
    technologies: [tech.react, tech.typescript, tech.tailwind],
    problem: "Descreva aqui o problema que o projeto resolve.",
    solution: "Descreva aqui como você resolveu o problema.",
    decisions: "Explique as escolhas técnicas e por que as fez.",
    results: "",
  },
  {
    slug: "exemplo-chatbot-de-atendimento",
    title: "Exemplo: Chatbot de atendimento",
    summary: "Projeto de exemplo. Troque pelo seu projeto real no Admin.",
    image_url: "",
    github_url: "",
    demo_url: "",
    featured: false,
    technologies: [tech.python, tech.django],
    problem: "Descreva aqui o problema que o projeto resolve.",
    solution: "Descreva aqui como você resolveu o problema.",
    decisions: "Explique as escolhas técnicas e por que as fez.",
    results: "",
  },
];

export const fallbackSkills: Skill[] = [
  { name: "Python", category: "backend", category_label: "Back-end", level: 4 },
  { name: "Django", category: "backend", category_label: "Back-end", level: 4 },
  { name: "SQL", category: "database", category_label: "Banco de dados", level: 3 },
  { name: "HTML e CSS", category: "frontend", category_label: "Front-end", level: 4 },
  { name: "JavaScript", category: "frontend", category_label: "Front-end", level: 2 },
  { name: "TypeScript", category: "frontend", category_label: "Front-end", level: 1 },
  { name: "React", category: "frontend", category_label: "Front-end", level: 1 },
  { name: "Next.js", category: "frontend", category_label: "Front-end", level: 1 },
  { name: "Git e GitHub", category: "tools", category_label: "Ferramentas", level: 4 },
];