import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tailwind CSS 4 processado pelo loader oficial do Turbopack.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Outras opções entram aqui (cabeçalhos de segurança, na Fase 5).
};

export default nextConfig;