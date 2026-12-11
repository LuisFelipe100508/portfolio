import type { MetadataRoute } from "next";

import { getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

const staticPaths = [
  "",
  "/sobre",
  "/projetos",
  "/habilidades",
  "/experiencia",
  "/contato",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();

  return [
    ...staticPaths.map((path) => ({ url: `${siteUrl}${path}` })),
    ...projects.map((project) => ({
      url: `${siteUrl}/projetos/${project.slug}`,
    })),
  ];
}