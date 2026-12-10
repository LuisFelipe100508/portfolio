import type { Metadata } from "next";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";
import { socialLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contato",
    description:
    "Entre em contato com Luis Felipe Silva para oportunidades em engenharia de software, desenvolvimento e engenharia de dados.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contato"
        title="Vamos conversar?"
        description="Busco oportunidades como engenheiro de software, desenvolvedor ou em engenharia de dados. Fale comigo pelos canais abaixo."
      />

      <Container className="grid gap-6 pb-24 md:grid-cols-2">
        <section className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl font-bold">Onde me encontrar</h2>
          {socialLinks.length > 0 ? (
            <ul className="mt-4 space-y-3 font-semibold">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-cyan hover:underline"
                  >
                    {link.label}
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-muted">Links em breve.</p>
          )}
        </section>

        {/* Provisório: este cartão será trocado pelo formulário seguro na Fase 5. */}
        <section className="glass rounded-2xl p-6">
          <h2 className="font-display text-xl font-bold">Envie uma mensagem</h2>
          <p className="mt-4 text-muted">
            Em breve: formulário de contato seguro, com validação e proteção
            contra spam.
          </p>
        </section>
      </Container>
    </>
  );
}