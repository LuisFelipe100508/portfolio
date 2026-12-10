import type { TimelineEntry } from "./types";

// Todos os textos do site ficam aqui. Para mudar o tom, edite só este arquivo.

export const siteConfig = {
  name: "Luis Felipe Silva",
  role: "Desenvolvedor Full Stack em formação",
  headline: "Do suporte de TI ao código:",
  highlight: "sistemas web seguros e bem cuidados.",
  intro:
    "Sou estudante de Ciência da Computação no IFSULDEMINAS. Trabalho com Python e Django e estou construindo, projeto a projeto, o caminho para o desenvolvimento full stack.",
  nav: [
    { label: "Sobre", href: "/sobre" },
    { label: "Projetos", href: "/projetos" },
    { label: "Habilidades", href: "/habilidades" },
    { label: "Experiência", href: "/experiencia" },
    { label: "Contato", href: "/contato" },
  ],
  explore: [
    {
      title: "Sobre mim",
      description: "Minha trajetória, do suporte de TI ao desenvolvimento.",
      href: "/sobre",
    },
    {
      title: "Habilidades",
      description: "As tecnologias que uso e o quanto domino cada uma.",
      href: "/habilidades",
    },
    {
      title: "Formação e experiência",
      description: "Estudos e atuação profissional em uma linha do tempo.",
      href: "/experiencia",
    },
    {
      title: "Contato",
      description: "Vamos conversar sobre uma vaga ou um projeto.",
      href: "/contato",
    },
  ],
  about: {
    lead: "Estudante de Ciência da Computação no IFSULDEMINAS e estagiário em TI, construindo a carreira em desenvolvimento de software.",
    journey: [
      "Faço estágio em TI desde setembro de 2026, em uma empresa de conserto de computadores, notebooks e impressoras. No estágio, aprendi muitos comandos de sistemas operacionais e bastante sobre hardware.",
      "Meu interesse por programação começou no curso técnico em Informática que fiz no IFSULDEMINAS de Muzambinho, durante o ensino médio. Desde março de 2026, estudo Ciência da Computação.",
      "Programo todos os dias e estou construindo um portfólio forte para o meu futuro. Tenho base em Python e Django e estou aprendendo JavaScript, React e Next.js construindo este próprio site.",
    ],
    goal: "Busco uma vaga como engenheiro de software, desenvolvedor ou na área de engenharia de dados, onde eu possa aplicar o que aprendo todos os dias e crescer com feedback.",
    site: "Este site é uma aplicação full stack real. O front-end usa Next.js, TypeScript e Tailwind CSS. O back-end usa Django e Django REST Framework, e os projetos e habilidades são cadastrados pelo Django Admin.",
  },
};

// Redes sociais. Links com valor vazio não aparecem no site.
const social = {
  github: "https://github.com/LuisFelipe100508",
  linkedin: "https://www.linkedin.com/in/luisfelipe100508/",
};

export const socialLinks = [
  { label: "GitHub", href: social.github },
  { label: "LinkedIn", href: social.linkedin },
].filter((link) => link.href !== "");

// Linha do tempo: do mais recente para o mais antigo.
export const timeline: TimelineEntry[] = [
  {
    kind: "work",
    period: "Setembro de 2026 – atual",
    title: "Estágio em TI",
    organization: "Empresa de conserto de computadores, notebooks e impressoras",
    description:
      "Estágio na área de TI, com aprendizado prático em comandos de sistemas operacionais e em hardware.",
  },
  {
    kind: "education",
    period: "Março de 2026 – atual",
    title: "Ciência da Computação",
    organization: "IFSULDEMINAS",
    description:
      "Graduação em andamento. Programo todos os dias e construo projetos para o meu portfólio.",
  },
  {
    kind: "education",
    period: "Ensino médio",
    title: "Técnico em Informática",
    organization: "IFSULDEMINAS, campus Muzambinho",
    description:
      "Curso técnico feito junto ao ensino médio, onde nasceu o meu interesse por programação.",
  },
];

// Ano exibido no rodapé. Atualize todo mês de janeiro.
export const copyrightYear = 2026;