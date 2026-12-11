"use client";

import { useEffect } from "react";

import Container from "@/components/Container";
import PageHeader from "@/components/PageHeader";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <PageHeader
        eyebrow="Ops"
        title="Algo deu errado"
        description="Não foi possível carregar esta página agora. Tente novamente em instantes."
      />
      <Container className="pb-24">
        <button
          type="button"
          onClick={reset}
          className="bg-accent-gradient rounded-full px-5 py-2.5 font-semibold text-on-accent"
        >
          Tentar novamente
        </button>
      </Container>
    </>
  );
}