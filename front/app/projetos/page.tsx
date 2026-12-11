import type { Metadata } from "next";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Projetos de Luis Felipe Silva com estudo de caso: problema, solução, decisões técnicas e resultados.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const featuredCount = projects.filter((project) => project.featured).length;

  return (
    <>
      <PageHeader
        eyebrow="Portfólio"
        title="Projetos"
        description="Cada projeto tem uma página com o problema que resolve, a solução, as decisões técnicas e os resultados."
      />
      <Container className="pb-24">
        <p className="mb-6 text-sm text-muted">
          {projects.length} {projects.length === 1 ? "projeto" : "projetos"},{" "}
          {featuredCount} em destaque
        </p>
        <ProjectsExplorer projects={projects} />
      </Container>
    </>
  );
}