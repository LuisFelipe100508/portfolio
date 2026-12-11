import type { Metadata } from "next";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Acessibilidade",
  description: "Recursos de acessibilidade deste site.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader eyebrow="Compromisso" title="Acessibilidade" />
      <Container className="max-w-3xl space-y-4 pb-24 text-lg text-muted">
        <p>Este site foi feito para ser usado com teclado e leitor de tela.</p>
        <p>Você pode ajustar cores, texto e espaçamento no painel de configurações.</p>
      </Container>
    </>
  );
}