import type { Metadata } from "next";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import ProjectsGrid from "@/components/ProjectsGrid";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Projetos de Luis Felipe Silva com estudo de caso: problema, solução, decisões técnicas e resultados.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        eyebrow="Portfólio"
        title="Projetos"
        description="Cada projeto tem uma página com o problema que resolve, a solução, as decisões técnicas e os resultados."
      />
      <Container className="pb-24">
        <ProjectsGrid projects={projects} />
      </Container>
    </>
  );
}