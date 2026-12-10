import type { Metadata } from "next";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import Timeline from "@/components/Timeline";
import { timeline } from "@/lib/content";

export const metadata: Metadata = {
  title: "Formação e experiência",
  description:
    "Formação acadêmica e experiência profissional de Luis Felipe Silva em uma linha do tempo.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Trajetória"
        title="Formação e experiência"
        description="Meus estudos e minha atuação profissional, do mais recente para o mais antigo."
      />
      <Container className="pb-24">
        <Timeline entries={timeline} />
      </Container>
    </>
  );
}