"use client";

import { m, type Variants } from "motion/react";

import type { Project } from "@/lib/types";

import ProjectCard from "./ProjectCard";

type ProjectsGridProps = {
  projects: Project[];
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  if (projects.length === 0) {
    return <p className="text-muted">Nenhum projeto publicado ainda.</p>;
  }

  return (
    <m.ul
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      className="projects-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
    >
      {projects.map((project) => (
        <m.li key={project.slug} variants={item}>
          <ProjectCard project={project} />
        </m.li>
      ))}
    </m.ul>
  );
}