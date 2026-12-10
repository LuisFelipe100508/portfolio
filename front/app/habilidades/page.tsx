import type { Metadata } from "next";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import SkillsExplorer from "@/components/SkillsExplorer";
import { getSkills } from "@/lib/skills";

export const metadata: Metadata = {
  title: "Habilidades",
  description:
    "Tecnologias e ferramentas que Luis Felipe Silva utiliza e o nível de domínio de cada uma.",
};

export default async function SkillsPage() {
  const skills = await getSkills();

  return (
    <>
      <PageHeader
        eyebrow="Habilidades"
        title="Habilidades"
        description="As tecnologias que uso e o nível de domínio de cada uma. Use os filtros para ver por categoria."
      />
      <Container className="pb-24">
        <SkillsExplorer skills={skills} />
      </Container>
    </>
  );
}