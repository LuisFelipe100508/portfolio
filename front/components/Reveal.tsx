"use client";

import { m } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

// Faz o conteúdo surgir suavemente quando entra na tela. Use só abaixo da
// primeira tela: o que já aparece ao abrir a página não deve esperar o JS.
export default function Reveal({
  children,
  className,
  delay = 0,
}: RevealProps) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </m.div>
  );
}