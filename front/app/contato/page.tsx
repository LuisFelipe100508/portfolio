import type { Metadata } from "next";

import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Entre em contato com Luis Felipe Silva para vagas, projetos e parcerias.",
};

export default function ContactPage() {
  return (
    <PageHeader
      eyebrow="Contato"
      title="Contato"
      description="Em construção: formulário seguro e links de LinkedIn e GitHub."
    />
  );
}