import type { Metadata } from "next";

import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Habilidades",
  description:
    "Tecnologias e ferramentas que Luis Felipe Silva utiliza e o nível de domínio de cada uma.",
};

export default function SkillsPage() {
  return (
    <PageHeader
      eyebrow="Habilidades"
      title="Habilidades"
      description="Em construção: visual interativo das minhas habilidades."
    />
  );
}