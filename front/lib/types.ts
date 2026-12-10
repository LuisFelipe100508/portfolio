// Formatos dos dados que a API Django devolve (nomes iguais aos do JSON).

export type Technology = {
  name: string;
  slug: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  image_url: string;
  github_url: string;
  demo_url: string;
  featured: boolean;
  technologies: Technology[];
};

export type ProjectDetail = Project & {
  problem: string;
  solution: string;
  decisions: string;
  results: string;
};

export type SkillCategory =
  | "backend"
  | "frontend"
  | "database"
  | "tools"
  | "other";

export type Skill = {
  name: string;
  category: SkillCategory;
  category_label: string;
  level: number;
};

export type NavItem = {
  label: string;
  href: string;
};

export type TimelineEntry = {
  kind: "education" | "work";
  period: string;
  title: string;
  organization: string;
  description: string;
};