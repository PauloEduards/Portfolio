import type { Metadata } from "next";
import type { ReactNode } from "react";

import { ContactSection } from "@/components/home/contact-section";
import { IntroSection } from "@/components/home/intro-section";
import { KnowledgeMap } from "@/components/home/knowledge-map";
import { ProjectsSection } from "@/components/home/projects-section";
import {
  AREAS,
  getProblemasDoProjeto,
  getProblemasPorArea,
  getProjetos,
} from "@/lib/content";
import { createMetadata, siteConfig } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Início",
  description: `Olá, me chamo ${siteConfig.name}. ${siteConfig.description}`,
  path: "/",
});

export default function HomePage(): ReactNode {
  // A página busca os dados; os componentes da home só recebem e mostram.
  const projetos = getProjetos().map((projeto) => ({
    projeto,
    problemas: getProblemasDoProjeto(projeto),
  }));
  const grupos = AREAS.map((area) => ({
    area,
    problemas: getProblemasPorArea(area),
  })).filter((grupo) => grupo.problemas.length > 0);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <IntroSection />
      <ProjectsSection itens={projetos} />
      <KnowledgeMap grupos={grupos} />
      <ContactSection />
    </main>
  );
}
