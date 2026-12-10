import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CabecalhoPagina } from "@/components/conteudo/cabecalho-pagina";
import { ProjetoCard } from "@/components/projetos/projeto-card";
import { getProblemasDoProjeto, getProjetos } from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

const DESCRICAO =
  "Projetos que construí ou estou construindo, cada um com as soluções desenvolvidas nele.";

export const metadata: Metadata = createMetadata({
  title: "Projetos",
  description: DESCRICAO,
  path: "/projetos",
});

export default function ProjetosPage(): ReactNode {
  const projetos = getProjetos();

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <CabecalhoPagina titulo="Projetos" descricao={DESCRICAO} />

      <div className="mx-auto w-full max-w-275 px-6 pb-24 sm:px-10">
        {projetos.length === 0 ? (
          <p className="text-foreground/60 text-center">
            Nenhum projeto publicado ainda.
          </p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 md:gap-7">
            {projetos.map((projeto) => (
              <li key={projeto.slug}>
                <ProjetoCard
                  projeto={projeto}
                  problemas={getProblemasDoProjeto(projeto)}
                  nivelTitulo="h2"
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
