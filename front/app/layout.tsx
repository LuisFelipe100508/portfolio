import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luis Felipe Silva | Desenvolvedor Full Stack",
  description:
    "Portfólio de Luis Felipe Silva, desenvolvedor full stack em formação, com projetos em Python, Django, React e Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}