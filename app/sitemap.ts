import type { MetadataRoute } from "next";

import { getProblemas, getProjetos } from "@/lib/content";
import { siteConfig } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const agora = new Date();

  const paginasFixas: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: agora,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/problemas`,
      lastModified: agora,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/projetos`,
      lastModified: agora,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sobre`,
      lastModified: agora,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const problemas: MetadataRoute.Sitemap = getProblemas().map((problema) => ({
    url: `${baseUrl}/problemas/${problema.slug}`,
    lastModified: problema.data,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const projetos: MetadataRoute.Sitemap = getProjetos().map((projeto) => ({
    url: `${baseUrl}/projetos/${projeto.slug}`,
    lastModified: projeto.data,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...paginasFixas, ...problemas, ...projetos];
}
