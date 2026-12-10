import Link from "next/link";
import type { ReactNode } from "react";

import {
  ROTULO_AREA,
  ROTULO_STATUS_PROBLEMA,
  type Area,
  type Problema,
} from "@/lib/content";

export type GrupoDeArea = {
  area: Area;
  problemas: Problema[];
};

// Classes completas por quantidade de colunas: o Tailwind só gera classes que
// aparecem escritas por inteiro no código (não funciona montar `md:grid-cols-${n}`).
const COLUNAS: Record<number, string> = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

// Seção 3: mapa de conhecimento. Full Stack no topo, uma área por ramo e os
// problemas de cada área embaixo, cada um com link para a página dele.
export function KnowledgeMap({ grupos }: { grupos: GrupoDeArea[] }): ReactNode {
  return (
    <section
      id="mapa"
      aria-labelledby="titulo-mapa"
      className="mx-auto w-full max-w-275 px-6 pt-20 sm:px-10"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="titulo-mapa"
          className="text-foreground font-serif text-[2.25rem] leading-[1.05] font-medium tracking-tight sm:text-[2.75rem]"
        >
          Soluções desenvolvidas
        </h2>
        <Link
          href="/problemas"
          className="focus-ring text-foreground/60 hover:text-foreground rounded-md text-sm font-medium tracking-tight transition-colors"
        >
          Ver lista completa
        </Link>
      </div>

      <div className="border-foreground/8 bg-background flex flex-col items-center rounded-4xl border p-6 sm:p-8">
        <div className="bg-foreground text-background rounded-full px-6 py-2 text-sm font-semibold tracking-wide uppercase">
          Full Stack
        </div>

        {grupos.length === 0 ? (
          <p className="text-foreground/60 mt-6 text-sm">
            Nenhuma solução publicada ainda.
          </p>
        ) : (
          <>
            <div aria-hidden="true" className="bg-foreground/20 h-8 w-px" />
            <div
              className={`grid w-full gap-10 ${COLUNAS[grupos.length] ?? "md:grid-cols-4"}`}
            >
              {grupos.map((grupo) => (
                <Ramo key={grupo.area} grupo={grupo} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function Ramo({ grupo }: { grupo: GrupoDeArea }): ReactNode {
  return (
    <div className="flex flex-col items-center">
      <h3 className="border-foreground/10 text-foreground rounded-full border px-5 py-1.5 text-sm font-semibold tracking-wide uppercase">
        {ROTULO_AREA[grupo.area]}
      </h3>
      <div aria-hidden="true" className="bg-foreground/20 h-6 w-px" />
      <ul className="flex flex-wrap justify-center gap-3">
        {grupo.problemas.map((problema) => (
          <li key={problema.slug}>
            <Link
              href={`/problemas/${problema.slug}`}
              title={problema.resumo}
              className="focus-ring border-foreground/8 bg-background text-foreground/85 hover:border-foreground/20 hover:text-foreground inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] tracking-tight transition-colors"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  problema.status === "resolvido"
                    ? "bg-foreground"
                    : "border-foreground/50 border"
                }`}
              />
              {problema.conceito}
              <span className="sr-only">
                ({ROTULO_STATUS_PROBLEMA[problema.status]})
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
