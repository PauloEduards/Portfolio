import { ContactSection } from "@/components/home/contact-section";
import { IntroSection } from "@/components/home/intro-section";
import { KnowledgeMap } from "@/components/home/knowledge-map";
import { ProjectsSection } from "@/components/home/projects-section";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Início",
  description: `Olá, me chamo ${siteConfig.name}. ${siteConfig.description}`,
  path: "/",
});

export default function HomePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <IntroSection />
      <ProjectsSection />
      <KnowledgeMap />
      <ContactSection />
    </main>
  );
}
