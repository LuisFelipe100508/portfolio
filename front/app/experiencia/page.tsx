import type { Metadata } from "next";

import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Formação e experiência",
  description:
    "Formação acadêmica e experiência profissional de Luis Felipe Silva em uma linha do tempo.",
};

export default function ExperiencePage() {
  return (
    <PageHeader
      eyebrow="Trajetória"
      title="Formação e experiência"
      description="Em construção: linha do tempo animada com estudos e atuação profissional."
    />
  );
}