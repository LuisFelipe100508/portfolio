import type { Metadata } from "next";

import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Trajetória de Luis Felipe Silva: do suporte de TI ao desenvolvimento full stack.",
};

export default function AboutPage() {
  return (
    <PageHeader
      eyebrow="Sobre"
      title="Sobre mim"
      description="Em construção: aqui entra a minha trajetória, do suporte de TI ao desenvolvimento full stack."
    />
  );
}