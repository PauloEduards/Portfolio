import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CabecalhoPagina } from "@/components/conteudo/cabecalho-pagina";
import { ProblemaCard } from "@/components/problemas/problema-card";
import {
  AREAS,
  getProblemasPorArea,
  getProjetosQueResolvem,
  ROTULO_AREA,
} from "@/lib/content";
import { createMetadata } from "@/lib/metadata";

const DESCRICAO =
  "Soluções para problemas reais de desenvolvimento, agrupadas por área, com os projetos onde cada uma foi aplicada.";

export const metadata: Metadata = createMetadata({
  title: "Soluções desenvolvidas",
  description: DESCRICAO,
  path: "/problemas",
});

export default function ProblemasPage(): ReactNode {
  // Só mostra as áreas que já têm pelo menos um problema.
  const grupos = AREAS.map((area) => ({
    area,
    problemas: getProblemasPorArea(area),
  })).filter((grupo) => grupo.problemas.length > 0);

  return (
    <main id="main-content" className="flex flex-1 flex-col">
      <CabecalhoPagina titulo="Soluções desenvolvidas" descricao={DESCRICAO} />

      <div className="mx-auto flex w-full max-w-275 flex-col gap-14 px-6 pb-24 sm:px-10">
        {grupos.length === 0 ? (
          <p className="text-foreground/60 text-center">
            Nenhuma solução publicada ainda.
          </p>
        ) : null}

        {grupos.map(({ area, problemas }) => (
          <section
            key={area}
            aria-labelledby={`area-${area}`}
            className="flex flex-col gap-5"
          >
            <h2
              id={`area-${area}`}
              className="text-foreground font-serif text-[1.75rem] font-medium tracking-tight"
            >
              {ROTULO_AREA[area]}
            </h2>
            <ul className="grid gap-5 md:grid-cols-2">
              {problemas.map((problema) => (
                <li key={problema.slug}>
                  <ProblemaCard
                    problema={problema}
                    quantidadeDeProjetos={
                      getProjetosQueResolvem(problema.slug).length
                    }
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
